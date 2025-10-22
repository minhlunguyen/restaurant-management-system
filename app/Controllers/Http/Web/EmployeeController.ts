import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import _get from 'lodash/get'
import EmployeeService from 'App/Services/EmployeeService'
import TokenService from 'App/Services/TokenService'
import { inject } from '@adonisjs/fold'
import BaseController from 'App/Controllers/Http/BaseController'
import ConvertUtil from 'App/Lib/Common/ConvertUtil'

@inject(['App/Services/EmployeeService', 'App/Services/TokenService'])
export default class EmployeeController extends BaseController {
  constructor(protected employeeService: EmployeeService, protected tokenService: TokenService) {
    super()
    this.employeeService = employeeService
    this.tokenService = tokenService
  }

  public async login({ request, response }: HttpContextContract) {
    // Get data as payload
    const params = request.only(['email', 'password', 'deviceId'])
    let employeeInfo = await this.employeeService.doLogin(params)
    employeeInfo = ConvertUtil.convertToJson(employeeInfo)
    //add token
    employeeInfo = await this.tokenService.addToken({ ...employeeInfo, deviceId: params.deviceId })

    const payload = await this.convertTypeMap({ data: employeeInfo }, { data: 'DataEmployee' })
    response.sendData(payload)
  }
  public async verify({ request, response }: HttpContextContract) {
    const payload = request.only(['verifyToken', 'email'])
    await this.employeeService.verifyUser(payload)
    const data = await this.convertTypeMap({ data: { result: true } }, { data: 'ResultCommon' })
    response.sendData(data)
  }
  public async forgotPassword({ request, response }: HttpContextContract) {
    // Get data as payload
    const payload = request.only(['email'])
    payload.email = payload.email.toLowerCase()
    // Insert/Send email
    await this.employeeService.execForgetPassword(payload)
    const data = await this.convertTypeMap({ data: { result: true } }, { data: 'ResultCommon' })
    response.sendData(data)
  }

  public async forgotPasswordCheck({ request, response }: HttpContextContract) {
    // Begin check token
    const payload: any = request.only(['token', 'email'])
    await this.employeeService.checkResetToken(payload)

    const data = await this.convertTypeMap({ data: { result: true } }, { data: 'ResultCommon' })
    response.sendData(data)
  }

  public async forgotPasswordChange({ request, response }: HttpContextContract) {
    await this.employeeService.resetPassword(request.only(['token', 'email', 'password']))

    const data = await this.convertTypeMap({ data: { result: true } }, { data: 'ResultCommon' })
    response.sendData(data)
  }

  public async viewProfile({ request, response }: HttpContextContract) {
    const userId = _get(request, 'userInfo._id')
    const userProfile = await this.employeeService.getEmployeeProfile(userId)

    const payload = await this.convertTypeMap({ data: userProfile }, { data: 'DataEmployee' })
    response.sendData(payload)
  }

  public async updateProfile({ request, response }: HttpContextContract) {
    const userId = _get(request, 'userInfo._id')
    const updateData = request.only([
      'firstName',
      'lastName',
      'gender',
      'dayOfBirth',
      'phone',
      'location',
      'employeeStatus',
      'jobTitle'
    ])
    //update
    const userProfile = await this.employeeService.updateEmployeeProfile(userId, updateData)
    const payload = await this.convertTypeMap({ data: userProfile }, { data: 'DataEmployee' })
    response.sendData(payload)
  }

  /**
   * Create new token and get it
   * @param param0
   */
  public async getNewToken({ request, response }: HttpContextContract) {
    // Get data as payload
    try {
      const token = request.header('authorization')
      const params: any = request.only(['refreshToken', 'deviceId'])
      const employeeInfo: any = await this.employeeService.getEmployeeByRefreshToken(params)

      // Validate before reset token
      await this.tokenService.validationRefreshToken({ ...employeeInfo, deviceId: params.deviceId, token: token })

      // Reset token
      const newTokenEntity: any = await this.tokenService.addToken({ ...employeeInfo, deviceId: params.deviceId }, true)

      const payload = await this.convertTypeMap({ data: newTokenEntity }, { data: 'DataEmployee' })
      response.sendData(payload)
    } catch (error) {
      throw error
    }
  }

  /**
   * Setting password when active account
   * @param object
   */
  public async settingPassword({ request, response }: HttpContextContract) {
    const payload = request.only(['verifyToken', 'email', 'password'])
    const employee = await this.employeeService.settingPassword(payload)
    const data = await this.convertTypeMap({ data: employee }, { data: 'DataEmployee' })
    response.sendData(data)
  }
}
