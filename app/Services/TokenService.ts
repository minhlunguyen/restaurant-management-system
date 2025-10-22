import UserService from 'App/Services/UserService'
import CompanyService from 'App/Services/CompanyService'
import RestaurantService from 'App/Services/RestaurantService'
import EmployeeService from 'App/Services/EmployeeService'
import TokenRepo from 'App/Repositories/TokenRepo'
import { inject } from '@adonisjs/fold'
import jwt from 'jsonwebtoken'
import Env from '@ioc:Adonis/Core/Env'
import EmployeeException from 'App/Exceptions/EmployeeException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _isEmpty from 'lodash/isEmpty'
import _omit from 'lodash/omit'
import _indexOf from 'lodash/indexOf'
import UnauthorizedException from 'App/Exceptions/UnauthorizedException'
import Loggers from 'App/Lib/Utils/Loggers'
import PermissionException from 'App/Exceptions/PermissionException'
import { ROLE_USER, USER_STATUS } from 'Config/constant'
import RestaurantException from 'App/Exceptions/RestaurantException'
import CompanyException from 'App/Exceptions/CompanyException'

@inject([
  'App/Repositories/TokenRepo',
  'App/Services/UserService',
  'App/Services/CompanyService',
  'App/Services/RestaurantService',
  'App/Services/EmployeeService'
])
export default class TokenService {
  constructor(
    protected tokenRepo: TokenRepo,
    protected userService: UserService,
    protected companyService: CompanyService,
    protected restaurantService: RestaurantService,
    protected employeeService: EmployeeService
  ) {
    this.tokenRepo = tokenRepo
    this.userService = userService
    this.companyService = companyService
    this.restaurantService = restaurantService
    this.employeeService = employeeService
  }

  /**
   * Create new user token
   * @param payload
   * @returns
   */
  public async addToken(payload, returnToken: boolean = false) {
    const token = Helper.generateToken(payload)
    const entity: any = {
      employeeId: payload._id,
      expiredTime: Helper.getSystemTime().add(Config.get('app.jwt.options.expiresIn'), 's').toDate(),
      deviceId: _get(payload, 'deviceId') || Helper.randomString(8, true),
      token: token
    }

    // Find Employee Token
    const tokenEntity = await this.tokenRepo.first({ employeeId: payload._id, deviceId: entity.deviceId })
    if (tokenEntity) {
      entity._id = tokenEntity._id
    }

    let newToken = await this.tokenRepo.upsert(entity)
    if (!newToken) {
      throw new EmployeeException(ErrorCode.UNAUTH.msg, ErrorCode.UNAUTH.code)
    }

    if (returnToken) {
      newToken = newToken.toJSON()
      _merge(newToken, _omit(entity, 'employeeId'))
      return newToken
    }

    payload.token = token

    return payload
  }

  /**
   * check token
   * @param token
   * @return employeeId if token valid
   */
  public async checkToken(token: string, roles: any) {
    const now = Helper.getSystemTime()

    // Check available token
    const tokenInfo = await this.tokenRepo.first({ token: token })
    if (_isEmpty(tokenInfo)) {
      throw new UnauthorizedException()
    }
    const expiredTime = Helper.getSystemTime(_get(tokenInfo, 'expiredTime'))

    if (now.isAfter(expiredTime)) {
      throw new UnauthorizedException(ErrorCode.UNAUTH_EXPIRED_TOKEN.msg, ErrorCode.UNAUTH_EXPIRED_TOKEN.code)
    }

    // Check role
    const secretKey = Env.get('JWT_SECRET')
    const payload = jwt.verify(token, secretKey)
    const { role, email } = payload
    if (_indexOf(roles, role) < 0) {
      throw new PermissionException()
    }

    let userInfo: any = await this.employeeService.getByEmail(email)
    if (_isEmpty(userInfo) || USER_STATUS.INVITING === userInfo.status) {
      throw new UnauthorizedException(ErrorCode.TOKEN_INVALID.msg, ErrorCode.TOKEN_INVALID.code)
    }
    _merge(userInfo, { role: role })
    return userInfo
  }

  public async checkAuth0Token(token: string) {
    const now = Helper.getSystemTime()
    //const payload = jwt.verify(token, Env.get('AUTH0_SIGN_KEY'))
    const payload = jwt.decode(token)
    const exp = Helper.getSystemUnix(_get(payload, 'exp'))
    if (now.isAfter(exp)) {
      throw new UnauthorizedException(ErrorCode.UNAUTH_EXPIRED_TOKEN.msg, ErrorCode.UNAUTH_EXPIRED_TOKEN.code)
    }

    const emailKey = Config.get('constant.AUTH0.NAMESPACE_EMAIL')
    if (_isEmpty(payload[emailKey])) {
      throw new UnauthorizedException(ErrorCode.TOKEN_INVALID.msg, ErrorCode.TOKEN_INVALID.code)
    }

    return payload[emailKey]
  }

  public async checkTokenAndRole(token: string, roles: any) {
    Loggers.consoleLog('checkTokenAndRole', token)
    const email = await this.checkAuth0Token(token)
    try {
      const resAuthenticate: any = {}
      let userInfo: any = await this.userService.getByEmail(email)
      userInfo = userInfo.toJSON()
      if (_isEmpty(userInfo) || USER_STATUS.INVITING === userInfo.status) {
        throw new UnauthorizedException(ErrorCode.TOKEN_INVALID.msg, ErrorCode.TOKEN_INVALID.code)
      }

      if (_indexOf(roles, userInfo.role) < 0) {
        throw new PermissionException()
      }

      // Return role
      if (userInfo.role === ROLE_USER.COMPANY) {
        const companyInfo: any = await this.companyService.getByEmail(email)
        if (_isEmpty(companyInfo)) {
          throw new CompanyException()
        }
        _merge(resAuthenticate, { companyInfo: companyInfo })
      } else if (userInfo.role === ROLE_USER.RESTAURANT) {
        const restaurantInfo: any = await this.restaurantService.getByEmail(email)
        if (_isEmpty(restaurantInfo)) {
          throw new RestaurantException()
        }
        _merge(resAuthenticate, { restaurantInfo: restaurantInfo })
      }

      _merge(resAuthenticate, { userInfo: userInfo })
      return resAuthenticate
    } catch (e) {
      Loggers.consoleError('checkTokenAndRole', e)
      throw e
    }
  }

  /**
   * Validation refreshToken
   * @param payload
   * @returns
   */
  public async validationRefreshToken(payload) {
    Loggers.consoleError('validationRefreshToken >>> ', payload)
    // Find Employee Entity
    const conditions: any = { employeeId: payload._id, deviceId: payload.deviceId, token: payload.token }
    const tokenEntity = await this.tokenRepo.first(conditions)
    if (!tokenEntity) {
      Loggers.consoleError('validationRefreshToken >>> Empty data')
      throw new EmployeeException(ErrorCode.UNAUTH.msg, ErrorCode.UNAUTH.code)
    }
    return true
  }
}
