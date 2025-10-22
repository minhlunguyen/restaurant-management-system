import UserRepo from 'App/Repositories/UserRepo'
import TokenRepo from 'App/Repositories/TokenRepo'
import Config from '@ioc:Adonis/Core/Config'
import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import UserException from 'App/Exceptions/UserException'
import CompanyException from 'App/Exceptions/CompanyException'
import RestaurantException from 'App/Exceptions/RestaurantException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import HashUtil from 'App/Lib/Utils/HashUtil'
import Helper from 'App/Lib/Common/Helper'
import util from 'util'
import InviteMailer from 'App/Lib/Mailer/InviteMailer'
import InviteRestaurantMailer from 'App/Lib/Mailer/InviteRestaurantMailer'
import InviteCompanyMailer from 'App/Lib/Mailer/InviteCompanyMailer'
import Auth0Management from 'App/Lib/Common/Auth0Management'
import Loggers from 'App/Lib/Utils/Loggers'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import ChangeEmailMailer from 'App/Lib/Mailer/ChangeEmailMailer'

@inject([
  'App/Repositories/UserRepo',
  'App/Repositories/TokenRepo',
  'App/Lib/Common/Auth0Management',
  'App/Repositories/CompanyRepo',
  'App/Repositories/RestaurantRepo'
])
export default class UserService {
  constructor(
    protected userRepo: UserRepo,
    protected tokenRepo: TokenRepo,
    protected auth0Management: Auth0Management,
    protected companyRepo: CompanyRepo,
    protected restaurantRepo: RestaurantRepo
  ) {
    this.userRepo = userRepo
    this.tokenRepo = tokenRepo
    this.auth0Management = auth0Management
    this.companyRepo = companyRepo
    this.restaurantRepo = restaurantRepo
  }

  /**
   * Create new user
   * @param payload
   * @param extra
   * @returns
   */
  public async createUser(payload: any, extra?: any) {
    Loggers.consoleLog('createUser', payload)
    const { email, password, role } = payload
    const getByEmail = await this.getByEmail(email)
    if (!_isEmpty(getByEmail)) {
      throw new UserException(ErrorCode.USER_EXIST.msg, ErrorCode.VALIDATOR.code)
    }
    if (!Object.values(Config.get('constant.ROLE_USER')).includes(role)) {
      throw new UserException(ErrorCode.USER_ROLE.msg, ErrorCode.VALIDATOR.code)
    }
    // Convert hash pass
    payload.password = await HashUtil.hash({ password: payload.password })

    // Generate verifyToken
    payload.verifyToken = Helper.randomString(Config.get('constant.employee.VERIFY_TOKEN_LENGTH'))

    try {
      const entity = await this.userRepo.insert(payload)
      const url = util.format(Config.get('mailer.urlAdminActiveSignup'), entity.verifyToken, entity.email)
      const data: object = { url: url, role: entity.role, email: email, password: password }
      let signUpMailer: InviteCompanyMailer | InviteRestaurantMailer | InviteMailer
      switch (role) {
        case Config.get('constant.ROLE_USER.COMPANY'): {
          const dataCompany = Object.assign(data, {
            companyName: !_isEmpty(extra) ? extra.companyName : '',
            companyOperator: !_isEmpty(extra) ? extra.companyOperator : ''
          })
          await this.auth0Management.createUserAuth0(email, password, dataCompany.companyName)
          signUpMailer = new InviteCompanyMailer(email, dataCompany)
          break
        }
        case Config.get('constant.ROLE_USER.RESTAURANT'): {
          const dataRestaurant = Object.assign(data, { restaurantName: !_isEmpty(extra) ? extra.restaurantName : '' })
          await this.auth0Management.createUserAuth0(email, password, dataRestaurant.restaurantName)
          signUpMailer = new InviteRestaurantMailer(email, dataRestaurant)
          break
        }
        default: {
          signUpMailer = new InviteMailer(email, data)
          break
        }
      }
      await signUpMailer.sendMail()
      return entity
    } catch (error) {
      Loggers.consoleError('createUser', error)
      throw new UserException(ErrorCode.USER_ADD.msg, ErrorCode.USER_ADD.code)
    }
  }
  /**
   * Verify email by verifyToken field
   * @param payload
   */
  public async verifyUser(payload) {
    Loggers.consoleLog('verifyUser', payload)
    const { verifyToken, email } = payload
    try {
      // Step 1: Find user by verifyToken field for active
      // Step 2: Update status for user and remove verifyToken
      const user: any = await this.userRepo.firstOrFail({ email: email })

      if (_isNil(user.verifyToken)) {
        throw new UserException(ErrorCode.USER_VERIFY.msg, ErrorCode.USER_VERIFY.code)
      }
      if (verifyToken !== user.verifyToken) {
        throw new UserException(ErrorCode.USER_VERIFY.msg, ErrorCode.USER_VERIFY.code)
      }

      await this.userRepo.updateOne(
        { _id: user._id },
        {
          status: Config.get('constant.employee.STATUS.ACTIVE'),
          $unset: { verifyToken: user.verifyToken }
        }
      )
      return user
    } catch (error) {
      Loggers.consoleError('verifyUser', error)
      throw new UserException(error.message || ErrorCode.USER_VERIFY.msg, error.code || ErrorCode.USER_VERIFY.code)
    }
  }
  /**
   * Get one by email
   * @param email
   * @returns
   */
  public async getByEmail(email) {
    Loggers.consoleLog('User >> getByEmail', email)
    try {
      return await this.userRepo.first({ email: email })
    } catch (error) {
      Loggers.consoleError('User >> getByEmail', error)
      throw new UserException()
    }
  }
  /**
   * Delete User profile
   * @param payload
   * @returns
   */

  public async deleteUser(payload) {
    Loggers.consoleLog('deleteUser', payload)
    try {
      payload = _omitBy(payload, _isNil)
      const { email } = payload

      const entity = await this.getByEmail(email)
      if (!_isEmpty(entity)) {
        await this.userRepo.softDelete({ email: email })
        try {
          await this.auth0Management.deleteUserAuth0(email)
        } catch (e) {
          Loggers.consoleError('deleteUserAuth0', e)
        }
      }
      return entity
    } catch (error) {
      Loggers.consoleError('deleteUser', error)
    }
  }

  /**
   * Get one by email and role
   * @param email
   * @returns
   */
  public async getRoleByEmail(email, role) {
    return await this.userRepo.first({ email: email, role: role })
  }
  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('User >> getById', id)
      const entity = await this.userRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new UserException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('User >> getById', error)
      throw error
    }
  }

  /**
   * Change email user,company/restaurant
   * @param payload
   * @returns
   */
  public async changeEmailAuth0(payload) {
    try {
      Loggers.consoleLog('changeEmailAuth0', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { email, name, oldEmail, generalPassword, role } = payload
      await this.auth0Management.createUserAuth0(email, generalPassword, name)
      try {
        await this.auth0Management.deleteUserAuth0(oldEmail)
      } catch (e) {
        Loggers.consoleError('deleteUserAuth0', e)
      }

      const url = Config.get('mailer.urlAdminPage')
      const data: object = { url: url, role: role, password: generalPassword, name: name, email: email }
      const changeEmailMailer = new ChangeEmailMailer(email, data)
      await changeEmailMailer.sendMail()

      return { result: true }
    } catch (error) {
      Loggers.consoleError('changeEmailAuth0', error)
      if (error instanceof UserException) {
        throw error
      }
      throw new UserException(
        error.message || ErrorCode.USER_CHANGE_EMAIL_ERROR.msg,
        error.code || ErrorCode.USER_CHANGE_EMAIL_ERROR.code
      )
    }
  }
  /**
   * Change email user,company/restaurant
   * @param payload
   * @returns
   */
  public async changeEmailUser(payload) {
    try {
      Loggers.consoleLog('changeEmailUser', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { email, entityUserRole, generalPasswordHash } = payload
      const entityNewEmail = await this.getByEmail(email)
      if (!_isEmpty(entityNewEmail)) {
        throw new UserException(ErrorCode.USER_EXIST.msg, ErrorCode.USER_EXIST.code)
      }
      const oldEmail = entityUserRole.email ? entityUserRole.email : entityUserRole.companyOperatorEmail
      const entityUser = await this.getByEmail(oldEmail)
      if (_isEmpty(entityUser)) {
        throw new UserException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
      }

      let name = ''
      if (entityUser.role === Config.get('constant.ROLE_USER.COMPANY')) {
        try {
          const companyInfo = await this.companyRepo.first({ companyOperatorEmail: oldEmail })
          if (_isEmpty(companyInfo)) {
            throw new UserException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
          }
          name = companyInfo.companyName
        } catch (error) {
          Loggers.consoleError('Company >> getByEmail', error)
          throw new CompanyException()
        }
      }
      if (entityUser.role === Config.get('constant.ROLE_USER.RESTAURANT')) {
        try {
          const restaurantInfo = await this.restaurantRepo.first({ email: oldEmail })
          if (_isEmpty(restaurantInfo)) {
            throw new UserException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
          }
          name = restaurantInfo.name
        } catch (error) {
          Loggers.consoleError('Restaurant >> getByEmail', error)
          throw new RestaurantException()
        }
      }

      await this.userRepo.updateOne(
        { _id: entityUser._id },
        {
          email: email,
          password: generalPasswordHash
        }
      )
      return { result: true, name: name, oldEmail: oldEmail, role: entityUser.role }
    } catch (error) {
      Loggers.consoleError('changeEmailUser', error)
      if (error instanceof UserException) {
        throw error
      }
      throw new UserException(
        error.message || ErrorCode.USER_CHANGE_EMAIL_ERROR.msg,
        error.code || ErrorCode.USER_CHANGE_EMAIL_ERROR.code
      )
    }
  }
  /**
   * restore changeEmail table user
   * @param payload
   * @returns
   */
  public async updateEmail(payload) {
    try {
      Loggers.consoleLog('updateEmail', payload)
      const { newEmail, oldEmail } = payload
      const entityUser = await this.getByEmail(newEmail)

      // Filter empty or null value
      if (_isEmpty(entityUser)) {
        throw new UserException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
      }
      return await this.userRepo.updateOne(
        { _id: entityUser._id },
        {
          email: oldEmail
        }
      )
    } catch (error) {
      Loggers.consoleError('updateEmail', error)
      if (error instanceof UserException) {
        throw error
      }
      throw new UserException(
        error.message || ErrorCode.USER_CHANGE_EMAIL_ERROR.msg,
        error.code || ErrorCode.USER_CHANGE_EMAIL_ERROR.code
      )
    }
  }
}
