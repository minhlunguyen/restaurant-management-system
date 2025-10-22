import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import { inject } from '@adonisjs/fold'
import UnauthorizedException from 'App/Exceptions/UnauthorizedException'
import _set from 'lodash/set'
import _indexOf from 'lodash/indexOf'
import _omit from 'lodash/omit'
import TokenService from 'App/Services/TokenService'

@inject(['App/Services/TokenService'])
export default class Authentication {
  constructor(protected tokenService: TokenService) {
    this.tokenService = tokenService
  }

  public async handle({ request }: HttpContextContract, next: () => Promise<void>, roles: Array<string>) {
    const token = request.header('authorization')
    let resAuthenication: any = {}
    if (!token) {
      throw new UnauthorizedException('Token not found')
    }
    try {
      if (_indexOf(roles, 'admin') >= 0 || _indexOf(roles, 'company') >= 0 || _indexOf(roles, 'restaurant') >= 0) {
        // Case: admin/company/restaurant role
        resAuthenication = await this.tokenService.checkTokenAndRole(token, roles)
        let { userInfo, restaurantInfo, companyInfo } = resAuthenication
        userInfo = _omit(userInfo, ['password', 'verifyToken', 'deleted_at', '__v'])
        _set(request, 'userInfo', userInfo)
        _set(request, 'restaurantInfo', restaurantInfo)
        _set(request, 'companyInfo', companyInfo)
      } else if (_indexOf(roles, 'employee') >= 0) {
        // Case: Employee/user role
        // Get info from employee table
        resAuthenication = await this.tokenService.checkToken(token, roles)
        resAuthenication = _omit(resAuthenication, ['password', 'verifyToken', 'deleted_at', '__v'])
        _set(request, 'userInfo', resAuthenication)
      } else {
        // Case: role is not support
        throw new UnauthorizedException(`Role does not support`)
      }
    } catch (error) {
      console.log('----------->', error) // eslint-disable-line
      throw error
    }

    await next()
  }
}
