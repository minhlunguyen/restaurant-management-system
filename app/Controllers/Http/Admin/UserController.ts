import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import UserService from 'App/Services/UserService'
import CompanyService from 'App/Services/CompanyService'
import RestaurantService from 'App/Services/RestaurantService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import BaseController from 'App/Controllers/Http/BaseController'
import { UserRequest } from 'App/Request/UserRequest'
import UserException from 'App/Exceptions/UserException'
import CompanyException from 'App/Exceptions/CompanyException'
import RestaurantException from 'App/Exceptions/RestaurantException'
import { ChangeEmailRequest } from 'App/Request/ChangeEmailRequest'
import Config from '@ioc:Adonis/Core/Config'
import ErrorCode from 'App/Exceptions/ErrorCode'
import Helper from 'App/Lib/Common/Helper'
import HashUtil from 'App/Lib/Utils/HashUtil'

@inject(['App/Services/UserService', 'App/Services/CompanyService', 'App/Services/RestaurantService'])
export default class UserController extends BaseController {
  constructor(
    protected userService: UserService,
    protected companyService: CompanyService,
    protected restaurantService: RestaurantService
  ) {
    super()
    this.userService = userService
    this.companyService = companyService
    this.restaurantService = restaurantService
  }

  /**
   * Create new customer in case customer cannot register
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    // Get data as payload
    const payload = new UserRequest(request)

    const entity = await this.userService.createUser(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataUser' })
    response.sendData(data)
  }
  public async verify({ request, response }: HttpContextContract) {
    const payload = request.only(['verifyToken', 'email'])
    await this.userService.verifyUser(payload)

    const data = await this.convertTypeMap({ data: { result: true } }, { data: 'DataUserVerifyCheck' })
    response.sendData(data)
  }

  /**
   * Get user info
   * @param HttpContextContract
   */
  public async userInfo({ request, response }: HttpContextContract) {
    try {
      const data = await this.convertTypeMap({ data: _get(request, 'userInfo') }, { data: 'DataUser' })
      response.sendData(data)
    } catch (error) {
      throw new UserException()
    }
  }
  /**
   * Change Email
   * @param HttpContextContract
   */
  public async changeEmail({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeEmailRequest(request)
    payload.id = id
    const entityUserRole =
      payload.role === Config.get('constant.ROLE_USER.COMPANY')
        ? await this.companyService.getById(id)
        : await this.restaurantService.getById(id)
    if (_isEmpty(entityUserRole)) {
      if (payload.role === Config.get('constant.ROLE_USER.COMPANY')) {
        throw new CompanyException()
      } else {
        throw new RestaurantException()
      }
    }
    try {
      const generalPassword = Helper.generalPassword(4, 2, 2, 1)
      const generalPasswordHash = await HashUtil.hash({ password: generalPassword })

      let resultUser = {}
      resultUser = await this.userService.changeEmailUser({
        ...payload,
        entityUserRole: entityUserRole,
        generalPasswordHash: generalPasswordHash
      })

      let resultInfo = {}
      if (payload.role === Config.get('constant.ROLE_USER.COMPANY')) {
        resultInfo = await this.companyService.updateCompany({
          id: entityUserRole.id,
          companyOperatorEmail: payload.email
        })
      } else {
        resultInfo = await this.restaurantService.updateRestaurant({ id: entityUserRole.id, email: payload.email })
      }

      if (!_isEmpty(resultInfo) && !_isEmpty(resultUser)) {
        const entity: any = await this.userService.changeEmailAuth0({
          ...payload,
          name: _get(resultUser, 'name'),
          oldEmail: _get(resultUser, 'oldEmail'),
          generalPassword: generalPassword,
          role: _get(resultUser, 'role')
        })
        if (entity) {
          const data = await this.convertTypeMap({ data: { result: true } }, { data: 'ResultCommon' })
          response.sendData(data)
        }
      }
    } catch (error) {
      //restore email
      const oldEmail = entityUserRole.email ? entityUserRole.email : entityUserRole.companyOperatorEmail

      await this.userService.updateEmail({ newEmail: payload.email, oldEmail: oldEmail })

      if (payload.role === Config.get('constant.ROLE_USER.COMPANY')) {
        await this.companyService.updateCompany({
          id: entityUserRole.id,
          companyOperatorEmail: oldEmail
        })
      } else {
        await this.restaurantService.updateRestaurant({ id: entityUserRole.id, email: oldEmail })
      }

      throw new UserException(
        error.message || ErrorCode.USER_CHANGE_EMAIL_ERROR.msg,
        error.code || ErrorCode.USER_CHANGE_EMAIL_ERROR.code
      )
    }
  }
}
