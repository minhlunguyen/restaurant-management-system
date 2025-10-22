import Env from '@ioc:Adonis/Core/Env'
import AppException from 'App/Exceptions/AppException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import Loggers from 'App/Lib/Utils/Loggers'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import qs from 'qs'
import axios from 'axios'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class Auth0Management {
  protected token
  protected tokenExpired
  protected config
  protected axiosInstance

  constructor() {
    this.token = null
    this.tokenExpired = 0
    this.config = {
      urlServer: Env.get('AUTH0_HOST'),
      clientId: Env.get('AUTH0_MANAGEMENT_CLIENT_ID'),
      secretKey: Env.get('AUTH0_MANAGEMENT_SECRET'),
      tokenLifetime: parseInt(Config.get('constant.AUTH0_CONFIG.AUTH0_MANAGEMENT_TOKEN_LIFETIME'))
    }
    this.axiosInstance = axios.create({
      baseURL: this.config.urlServer
    })

    this.axiosInstance.interceptors.request.use((request) => {
      const { data, method, url, headers } = request
      Loggers.consoleLog('Auth0 management api request:', JSON.stringify({ headers, data, method, url }))
      return request
    })

    this.axiosInstance.interceptors.response.use(
      (response) => {
        const data = _get(response, 'data')
        Loggers.consoleLog('Auth0 management api response:', JSON.stringify(data))
        return data
      },
      (error) => {
        const dataError = _get(error, 'response.data', {})
        let logData
        if (!_isEmpty(dataError)) {
          logData = dataError
        } else {
          logData = error
        }
        Loggers.consoleLog('Auth0 management api request error:', JSON.stringify(logData))
        const message = _get(logData, 'message') || ErrorCode.ERROR_AUTH0_API.msg
        throw new AppException(message, ErrorCode.ERROR_AUTH0_API.code)
      }
    )
  }

  public getUrl(path) {
    return this.config.urlServer + 'api/v2/' + path
  }

  public async callApi(payload) {
    const { path, method, data } = payload
    let url = path
    const token = await this.generateToken()
    const headers = {
      Authorization: `Bearer ${token}`,
      'cache-control': 'no-cache'
    }
    if (method !== 'get') {
      headers['Content-Type'] = 'application/json'
    } else {
      url += '?' + qs.stringify(data)
    }
    const axiosParams = {
      method: method,
      url: this.getUrl(url),
      headers: headers,
      data: data || {}
    }
    return await this.axiosInstance(axiosParams)
  }

  public async generateToken() {
    const time = Helper.getSystemTime().unix()
    if (this.tokenExpired > time - 10) {
      return this.token
    }

    const response = await axios.post(
      `${this.config.urlServer}oauth/token`,
      {
        client_id: this.config.clientId,
        client_secret: this.config.secretKey,
        grant_type: Config.get('constant.AUTH0_CONFIG.AUTH0_MANAGEMENT_GRANT_TYPE'),
        audience: Env.get('AUTH0_AUDIENCE')
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    const expiresIn = _get(response, 'data.expires_in', 60)
    this.token = _get(response, 'data.access_token')
    this.tokenExpired = time + expiresIn

    Loggers.consoleLog('Token info: ', response.data)
    Loggers.consoleLog('Token expire at: ', Helper.getSystemUnix(this.tokenExpired).toISOString())

    return this.token
  }

  public async getUserIdByEmail(email) {
    const res = await this.callApi({
      path: `users-by-email`,
      method: 'get',
      data: {
        email: email
      }
    })
    return _get(res, `0.user_id`)
  }

  public async createUserAuth0(email, password, name) {
    const res = await this.callApi({
      path: 'users',
      method: 'post',
      data: {
        email: email,
        password: password,
        verify_email: false,
        email_verified: true,
        name: name,
        connection: 'Username-Password-Authentication'
      }
    })
    return _get(res, `user_id`)
  }

  public async updateUserAuth0(email, name) {
    const userIdAuth0 = await this.getUserIdByEmail(email)

    const res = await this.callApi({
      path: 'users/' + userIdAuth0,
      method: 'patch',
      data: {
        name: name
      }
    })
    return res
  }
  public async deleteUserAuth0(email) {
    const userIdAuth0 = await this.getUserIdByEmail(email)

    const res = await this.callApi({
      path: 'users/' + userIdAuth0,
      method: 'delete'
    })
    return res
  }
}
