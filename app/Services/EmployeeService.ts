import EmployeeRepo from 'App/Repositories/EmployeeRepo'
import TokenRepo from 'App/Repositories/TokenRepo'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import Config from '@ioc:Adonis/Core/Config'
import { inject } from '@adonisjs/fold'
import jwt from 'jsonwebtoken'
import Env from '@ioc:Adonis/Core/Env'
import UnauthorizedException from 'App/Exceptions/UnauthorizedException'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import _isNil from 'lodash/isNil'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _compact from 'lodash/compact'
import _clone from 'lodash/clone'
import _omit from 'lodash/omit'
import { parseString } from '@fast-csv/parse'
import { Buffer } from 'buffer'
import EmployeeException from 'App/Exceptions/EmployeeException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import HashUtil from 'App/Lib/Utils/HashUtil'
import Helper from 'App/Lib/Common/Helper'
import util from 'util'
import TokenException from 'App/Exceptions/TokenException'
import mongoose from 'mongoose'
import ForgotPasswordMailer from 'App/Lib/Mailer/ForgotPasswordMailer'
import EmployeeInvitationMailer from 'App/Lib/Mailer/EmployeeInvitationMailer'
import EmployeeActivationMailer from 'App/Lib/Mailer/EmployeeActivationMailer'
import Loggers from 'App/Lib/Utils/Loggers'

@inject([
  'App/Repositories/EmployeeRepo',
  'App/Repositories/TokenRepo',
  'App/Repositories/CompanyRepo',
  'App/Services/TokenService'
])
export default class EmployeeService {
  constructor(
    protected employeeRepo: EmployeeRepo,
    protected tokenRepo: TokenRepo,
    protected companyRepo: CompanyRepo
  ) {
    this.employeeRepo = employeeRepo
    this.tokenRepo = tokenRepo
    this.companyRepo = companyRepo
  }

  /**
   * Create new employee
   * @param payload
   * @returns
   */
  public async createEmployee(payload: any) {
    Loggers.consoleLog('createEmployee', payload)
    // Check unique email/employeename
    const { email } = payload
    const getByEmail = await this.getByEmail(email)
    if (!_isEmpty(getByEmail)) {
      throw new EmployeeException(ErrorCode.EMPLOYEE_EXIST.msg, ErrorCode.EMPLOYEE_EXIST.code)
    }

    // Convert hash pass
    payload.password = await HashUtil.hash({ password: Helper.generalPassword(3, 3, 1, 1) })

    // Generate verifyToken
    payload.verifyToken = Helper.randomString(Config.get('constant.employee.VERIFY_TOKEN_LENGTH'))
    try {
      const entity = await this.employeeRepo.insert(payload)
      const url = util.format(
        Config.get('mailer.urlActiveSignup'),
        entity.verifyToken,
        encodeURIComponent(entity.email)
      )
      const data: object = { url: url, email: email }
      const employeeInvitationMailer = new EmployeeInvitationMailer(email, data)
      await employeeInvitationMailer.sendMail()
      return entity
    } catch (error) {
      Loggers.consoleError('createEmployee', error)
      throw new EmployeeException(ErrorCode.EMPLOYEE_ADD.msg, ErrorCode.EMPLOYEE_ADD.code)
    }
  }

  /**
   * Get one by email
   * @param email
   * @returns
   */
  public async getByEmail(email) {
    return await this.employeeRepo.first({ email: email })
  }

  public async doLogin(payload) {
    let employeeInfo: any
    let companyInfo: any
    try {
      employeeInfo = await this.employeeRepo.first({ email: payload.email.toLowerCase(), isDeleted: { $ne: true } })
      companyInfo = await this.companyRepo.first({ _id: employeeInfo.companyId, isDeleted: { $ne: true } })
    } catch (error) {
      throw new EmployeeException(ErrorCode.EXECUTE_QUERY_ERROR.msg, ErrorCode.EXECUTE_QUERY_ERROR.code)
    }

    if (!employeeInfo || !companyInfo) {
      throw new EmployeeException(ErrorCode.UNAUTH.msg, ErrorCode.UNAUTH.code)
    }

    if (!(await HashUtil.verify({ hashed: employeeInfo.password, password: payload.password }))) {
      throw new EmployeeException(ErrorCode.UNAUTH.msg, ErrorCode.UNAUTH.code)
    }

    // Throw error when user inactive
    this.throwEmployeeInactive(employeeInfo)

    const newEmployeeInfo = await this.addRefreshTokenWhenLogin(employeeInfo)

    return newEmployeeInfo
  }

  /**
   * Verify email by verifyToken field
   * @param payload
   */
  public async verifyUser(payload) {
    const { verifyToken, email } = payload
    try {
      // Step 1: Find user by verifyToken field for active
      // Step 2: Return user information
      const user: any = await this.employeeRepo.firstOrFail({ email: email, isDeleted: { $ne: true } })
      if (_isNil(user.verifyToken)) {
        throw new EmployeeException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
      }
      if (verifyToken !== user.verifyToken) {
        throw new EmployeeException(ErrorCode.USER_VERIFY.msg, ErrorCode.USER_VERIFY.code)
      }
      return user
    } catch (error) {
      console.log('Throw error >>>', error) // eslint-disable-line
      throw new EmployeeException(ErrorCode.USER_VERIFY.msg, ErrorCode.USER_VERIFY.code)
    }
  }

  /**
   * Execute forget password requesting
   * @param params
   * @returns
   */
  public async execForgetPassword(params) {
    const { email } = params

    // Check email has been exists or not
    const employee = await this.getByEmail(email)
    if (_isEmpty(employee) || employee.isDeleted === true) {
      throw new EmployeeException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.VALIDATOR.code)
    }

    // Generate token
    const token = Helper.randomString(Config.get('constant.system.TOKEN_LENGTH'))

    try {
      // Build url
      const url = util.format(
        Config.get('mailer.urlResetPassword'),
        'token',
        token,
        'email',
        encodeURIComponent(employee.email)
      )
      const forgotPasswordMail = new ForgotPasswordMailer(employee.email, { url: url })
      await forgotPasswordMail.sendMail()

      // Prepare data for insert into tokens
      const expiredTime = Helper.getSystemTime().add(parseInt(Config.get('constant.employee.EXPIRED_TIME')), 'm')

      const payload = {
        resetToken: token,
        resetTokenExpired: expiredTime
      }

      await this.employeeRepo.update(employee, payload)
      return true
    } catch (error) {
      throw error
    }
  }

  /**
   * getEmployeeProfile
   * @param employeeId
   * @returns
   */
  public async getEmployeeProfile(employeeId: string) {
    try {
      const employeeProfile = await this.employeeRepo.first({ _id: employeeId })
      return employeeProfile.toJSON()
    } catch (error) {
      throw new EmployeeException(ErrorCode.EXECUTE_QUERY_ERROR.msg, ErrorCode.EXECUTE_QUERY_ERROR.code)
    }
  }

  /**
   * updateEmployeeProfile
   * @param employeeId
   * @param payload
   * @returns
   */
  public async updateEmployeeProfile(employeeId, payload) {
    //check unique email
    if (payload?.email && (await this.employeeRepo.isUnique({ email: payload.email }, employeeId))) {
      throw new EmployeeException(ErrorCode.EMAIL_EXIST.msg, ErrorCode.EMAIL_EXIST.code)
    }
    //check unique email
    if (payload?.phone && (await this.employeeRepo.isUnique({ phone: payload.phone }, employeeId))) {
      throw new EmployeeException(ErrorCode.PHONE_EXIST.msg, ErrorCode.PHONE_EXIST.code)
    }
    //get employeeInfo
    const employeeInfo = await this.getEmployeeProfile(employeeId)

    const countryCode = employeeInfo.countryCode
      ? employeeInfo.countryCode
      : Config.get('constant.employee.DEFAULT_COUNTRY_CODE')
    const phoneNumber = Helper.getPhoneNumberFormat(employeeInfo.phone, countryCode)
    const newPhoneNumber = Helper.getPhoneNumberFormat(payload.phone, countryCode)
    if (payload?.phone && phoneNumber !== newPhoneNumber) {
      payload.isVerifyPhone = false
    }

    try {
      const newProfile = await this.employeeRepo.findOneAndUpdate({ _id: employeeId }, payload, { new: true })
      return newProfile
    } catch (error) {
      throw new EmployeeException(ErrorCode.EXECUTE_QUERY_ERROR.msg, ErrorCode.EXECUTE_QUERY_ERROR.code)
    }
  }

  /**
   *
   * @param filter
   * @param paging
   */
  public async getEmployeeList(filter: any, paging: object) {
    let { keyword, beginCreatedAt, endCreatedAt, order, orderBy, companyId } = filter
    const condition: object = {}
    const conditionDate: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}

    const pageObj = this.employeeRepo.makePagingPayload(paging)
    // sort
    const orderFormat = Helper.getOrderFormat(order)
    if (!_isEmpty(order) && !_isEmpty(orderBy)) {
      sort[orderBy] = orderFormat
    }

    _merge(condition, { companyId: companyId })
    // Date condition
    if (!_isEmpty(beginCreatedAt) || !_isEmpty(endCreatedAt)) {
      conditionDate['createdAt'] = {}
      if (!_isEmpty(beginCreatedAt)) {
        _merge(conditionDate['createdAt'], { $gte: Helper.getSystemTime(beginCreatedAt) })
      }
      if (!_isEmpty(endCreatedAt)) {
        _merge(conditionDate['createdAt'], { $lte: Helper.getSystemTime(endCreatedAt) })
      }
    }

    // Keyword condition
    if (!_isEmpty(keyword)) {
      let keywordRegex = this.employeeRepo.makeRegex(keyword)
      conditionKeyword['$or'] = [
        { firstName: keywordRegex },
        { lastName: keywordRegex },
        { email: keywordRegex },
        { employeeStatus: keywordRegex },
        { location: keywordRegex }
      ]

      // Convert objectid
      try {
        const objectId = new mongoose.Types.ObjectId(keyword)
        conditionKeyword['$or'].unshift({ _id: objectId })
      } catch (error) {} // eslint-disable-line
    }

    if (!_isEmpty(conditionDate) || !_isEmpty(conditionKeyword)) {
      condition['$and'] = []
      condition['$and'].push(conditionDate, conditionKeyword)
    }

    return await this.employeeRepo.paginate(condition, pageObj, sort)
  }

  /**
   * Check reset token
   * @param token
   * @return valid token
   */
  public async checkResetToken(payload: any) {
    const now = Helper.getSystemTime()
    const { token, email } = payload

    // Get employee by email
    const employee: any = await this.employeeRepo.firstOrFail({ email: email })
    if (_isNil(employee)) {
      throw new EmployeeException(ErrorCode.EMPLOYEE_NOT_EXIST.msg, ErrorCode.EMPLOYEE_NOT_EXIST.code)
    }
    if (token !== employee.resetToken) {
      throw new EmployeeException(ErrorCode.USER_VERIFY.msg, ErrorCode.USER_VERIFY.code)
    }

    // Check exists token
    if (_isEmpty(employee)) {
      throw new TokenException(ErrorCode.TOKEN_INVALID.msg, ErrorCode.TOKEN_INVALID.code)
    }

    // Validation expired time
    const expiredTime = Helper.getSystemTime(_get(employee, 'resetTokenExpired'))
    if (now.isAfter(expiredTime)) {
      throw new TokenException(ErrorCode.TOKEN_EXPIRED_TIME.msg, ErrorCode.TOKEN_EXPIRED_TIME.code)
    }

    return employee
  }

  /**
   * Reset password
   * @param payload
   * @returns
   */
  public async resetPassword(payload: any) {
    const { password } = payload

    // Start transaction
    const session = await this.employeeRepo.startSession()
    session.startTransaction()

    try {
      // Get employee by exists token
      const employee = await this.checkResetToken(payload)

      // Prepare data for update employee in employees table
      payload = _omit(payload, ['token']) // Remove field that no need
      _merge(payload, {
        password: await HashUtil.hash({ password: password }), // Convert hass pass
        resetToken: null,
        resetTokenExpired: null
      })

      await this.employeeRepo.update(employee, payload, session)

      // Remove all token that related to employee
      await this.tokenRepo.remove({ employeeId: employee.id }, session)

      // Commit transaction
      await session.commitTransaction()
      session.endSession()

      return true
    } catch (error) {
      await session.abortTransaction()
      session.endSession()
      throw error
    }
  }

  /**
   * Get employee by refreshToken
   * @param payload
   * @returns
   */
  public async getEmployeeByRefreshToken(payload) {
    Loggers.consoleLog('getEmployeeByRefreshToken >>> ', payload)
    const { refreshToken } = payload
    let employeeInfo: any
    try {
      employeeInfo = await this.employeeRepo.first({ refreshToken: refreshToken })
    } catch (error) {
      Loggers.consoleLog('getEmployeeByRefreshToken >>> error >>> ', error)
      throw new EmployeeException(ErrorCode.EXECUTE_QUERY_ERROR.msg, ErrorCode.EXECUTE_QUERY_ERROR.code)
    }

    if (!employeeInfo) {
      Loggers.consoleLog('getEmployeeByRefreshToken >>> Not found employee')
      throw new EmployeeException(ErrorCode.UNAUTH.msg, ErrorCode.UNAUTH.code)
    }

    // Check expired
    const now = Helper.getSystemTime()
    const secretKey = Env.get('JWT_SECRET')
    try {
      const payloadToken = jwt.verify(refreshToken, secretKey)
      const { expiredTime } = payloadToken
      if (now.isAfter(expiredTime)) {
        throw new UnauthorizedException(ErrorCode.UNAUTH_EXPIRED_TOKEN.msg, ErrorCode.UNAUTH_EXPIRED_TOKEN.code)
      }
    } catch (error) {
      throw new UnauthorizedException(ErrorCode.TOKEN_INVALID.msg, ErrorCode.TOKEN_INVALID.code)
    }

    return employeeInfo.toJSON()
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getByEmployeeCompanyById(conditions) {
    try {
      const { id, companyId } = conditions
      Loggers.consoleLog('getByEmployeeCompanyById', id)
      return await this.employeeRepo.firstOrFail({ _id: id, companyId: companyId })
    } catch (error) {
      Loggers.consoleError('getByEmployeeCompanyById', error)
      throw new EmployeeException()
    }
  }

  /**
   * Update employee
   * @param payload
   * @returns
   */
  public async updateEmployee(payload) {
    try {
      Loggers.consoleLog('updateEmployee', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { id } = payload

      const entity = await this.getByEmployeeCompanyById(payload)

      if (_isEmpty(entity)) {
        throw new EmployeeException()
      }

      //check unique email
      if (payload?.email && (await this.employeeRepo.isUnique({ email: payload.email }, id))) {
        throw new EmployeeException(ErrorCode.EMAIL_EXIST.msg, ErrorCode.EMAIL_EXIST.code)
      }
      //check unique phone
      if (payload?.phone && (await this.employeeRepo.isUnique({ phone: payload.phone }, id))) {
        throw new EmployeeException(ErrorCode.PHONE_EXIST.msg, ErrorCode.PHONE_EXIST.code)
      }

      await this.employeeRepo.update(entity, payload)
      return entity
    } catch (error) {
      Loggers.consoleError('updateEmployee', error)
      if (error instanceof EmployeeException) {
        throw error
      }
      throw new EmployeeException(ErrorCode.EMPLOYEE_EDIT.msg, ErrorCode.EMPLOYEE_EDIT.code)
    }
  }

  /**
   * Delete employee
   * @param payload
   * @returns
   */
  public async deleteEmployee(payload) {
    try {
      Loggers.consoleLog('deleteEmployee', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getByEmployeeCompanyById(payload)

      if (_isEmpty(entity)) {
        throw new EmployeeException()
      }

      await this.employeeRepo.softDelete({ _id: id })
      await this.tokenRepo.remove({ employeeId: new mongoose.Types.ObjectId(id) })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteEmployee', error)
      if (error instanceof EmployeeException) {
        throw error
      }
      throw new EmployeeException(ErrorCode.EMPLOYEE_DELETE.msg, ErrorCode.EMPLOYEE_DELETE.code)
    }
  }

  /**
   * Setting password
   * @param payload
   * @returns
   */
  public async settingPassword(payload: any) {
    Loggers.consoleLog('settingPassword', payload)
    const { password } = payload
    try {
      const employee: any = await this.verifyUser(payload)

      if (employee.status === Config.get('constant.employee.STATUS.ACTIVE')) {
        throw new EmployeeException(ErrorCode.USER_HAS_BEEN_ACTIVE.msg, ErrorCode.USER_HAS_BEEN_ACTIVE.code)
      }
      await this.employeeRepo.updateOne(
        { _id: employee._id },
        {
          status: Config.get('constant.employee.STATUS.ACTIVE'),
          password: await HashUtil.hash({ password: password }), // Convert hass pass
          $unset: { verifyToken: employee.verifyToken }
        }
      )

      // Begin send email
      const data: object = { email: employee.email }
      const employeeActivationMailer = new EmployeeActivationMailer(employee.email, data)
      await employeeActivationMailer.sendMail()

      return employee
    } catch (error) {
      Loggers.consoleError('settingPassword', error)
      if (error instanceof EmployeeException) {
        throw error
      }
      throw new EmployeeException(ErrorCode.EMPLOYEE_SETTING_PASSWORD.msg, ErrorCode.EMPLOYEE_SETTING_PASSWORD.code)
    }
  }

  /**
   * Import employee
   * @param payload
   * @returns
   */
  public async importEmployee(payload) {
    try {
      Loggers.consoleLog('importEmployee', payload)

      const { companyId } = payload
      let isImported: boolean = true

      this.validateFormatFile(payload)

      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const rows: any = await this.readCsvFile(payload)

      const { listErrors, availableRows } = await this.validateCsvRecord(rows, payload)
      if (_isEmpty(availableRows)) {
        isImported = false
      }

      await this.saveMultipleEmployees(companyId, availableRows)

      return {
        listErrorCsv: listErrors,
        isImported: isImported
      }
    } catch (error) {
      Loggers.consoleError('importEmployee', error)
      if (error instanceof EmployeeException) {
        throw error
      }
      throw new EmployeeException(ErrorCode.EMPLOYEE_CSV_IMPORT.msg, ErrorCode.EMPLOYEE_CSV_IMPORT.code)
    }
  }

  protected validateFormatFile(payload) {
    const { mimeType } = payload
    const ext = Config.get('constant.employee.ALLOW_UPLOAD_EXTENSION')
    if (!_isEmpty(ext[mimeType])) {
      return true
    }
    throw new EmployeeException(ErrorCode.EMPLOYEE_CSV_UPLOAD.msg, ErrorCode.EMPLOYEE_CSV_UPLOAD.code)
  }

  protected async readCsvFromString(csvContent: any) {
    return new Promise((resolve, reject) => {
      let rows: any = []
      parseString(csvContent, { headers: false })
        .on('error', (err) => reject(err))
        .on('data', (row: any = {}) => {
          rows.push(row)
        })
        .on('end', () => {
          resolve(rows)
        })
    })
  }

  protected async convertCsvStringToArray(csvContent: any, fields: any) {
    let fileRows: any = await this.readCsvFromString(csvContent)
    let rows: any = fileRows.map((rowArray, index) => {
      if (index !== 0) {
        let rowObject: any = {}
        for (let i = 0; i < rowArray.length; i++) {
          if (_isEmpty(fields[i])) {
            continue
          }
          let digitsPattern = /^\d+$/
          if (digitsPattern.test(rowArray[i])) {
            rowObject[fields[i]] = parseInt(rowArray[i])
          } else {
            rowObject[fields[i]] = rowArray[i].trim()
          }
        }
        return rowObject
      }
    })
    return _compact(rows)
  }

  protected async readCsvFile(payload: any) {
    const { fileContent } = payload
    const buffer = Buffer.from(fileContent, 'base64')
    return await this.convertCsvStringToArray(buffer.toString('utf8'), ['email'])
  }

  protected async saveMultipleEmployees(companyId: any, rows: any) {
    const listDataSendMail: any = []
    // Start transaction
    const session = await this.employeeRepo.startSession()
    session.startTransaction()

    try {
      for (let key in rows) {
        const value = rows[key]
        // value.gender = Config.get('constant.employee.GENDER.OTHER')
        // value.phone = Helper.generalPassword(0, 0, 11, 0)
        // value.location = 'Unknown'
        // Convert hash pass
        value.email = value.email.toLowerCase()
        value.password = await HashUtil.hash({ password: Helper.generalPassword(3, 3, 1, 1) })
        // Generate verifyToken
        value.verifyToken = Helper.randomString(Config.get('constant.employee.VERIFY_TOKEN_LENGTH'))
        value.companyId = companyId

        await this.employeeRepo.insert(value)

        // Merge new data
        listDataSendMail.push(value)
      }

      // Commit transaction
      await session.commitTransaction()
      session.endSession()

      // Begin send email
      for (let key in listDataSendMail) {
        const value = listDataSendMail[key]
        const { email, verifyToken } = value
        const url = util.format(Config.get('mailer.urlActiveSignup'), verifyToken, encodeURIComponent(email))
        const data: object = { url: url, email: email }
        const employeeInvitationMailer = new EmployeeInvitationMailer(email, data)
        await employeeInvitationMailer.sendMail()
      }

      return true
    } catch (error) {
      await session.abortTransaction()
      session.endSession()
      throw error
    }
  }

  protected async validateCsvRecord(rows: any, payload: any) {
    let listErrors: any = {}
    const availableRows: any = []
    const { companyId } = payload
    for (let key in rows) {
      let available: boolean = true
      const lineNumber = `${Helper._t('company.validator.employeeCreate.textLine')} ${parseInt(key) + 1}`
      listErrors[lineNumber] = []
      const value = rows[key]
      // Validate max length
      // const maxLengthFirstNameField = Helper.validateMaxLength({
      //   key: 'firstName',
      //   value: value.firstName,
      //   maxLength: 10
      // })
      // if (maxLengthFirstNameField !== true) {
      //   listErrors[lineNumber].push(maxLengthFirstNameField)
      //   available = false
      // }
      // const maxLengthLastNameField = Helper.validateMaxLength({ key: 'lastName', value: value.lastName, maxLength: 10 })
      // if (maxLengthLastNameField !== true) {
      //   listErrors[lineNumber].push(maxLengthLastNameField)
      //   available = false
      // }
      // Validate min length
      // const minLengthFirstNameField = Helper.validateMinLength({
      //   key: 'firstName',
      //   value: value.firstName,
      //   minLength: 2
      // })
      // if (minLengthFirstNameField !== true) {
      //   listErrors[lineNumber].push(minLengthFirstNameField)
      //   available = false
      // }
      // const minLengthLastNameField = Helper.validateMinLength({ key: 'lastName', value: value.lastName, minLength: 2 })
      // if (minLengthLastNameField !== true) {
      //   listErrors[lineNumber].push(minLengthLastNameField)
      //   available = false
      // }
      // Validate in compare
      // value.employeeStatus = _toLower(value.employeeStatus)
      // const employeeStatusField = Helper.validateIn({
      //   key: 'employeeStatus',
      //   value: value.employeeStatus,
      //   inCompare: _values(Config.get('constant.employee.EMPLOYEE_STATUS'))
      // })
      // if (employeeStatusField !== true) {
      //   listErrors[lineNumber].push(employeeStatusField)
      //   available = false
      // }
      // Validate email
      const emailValidField = await Helper.validateEmail({ key: 'email', value: value.email })
      if (emailValidField !== true) {
        listErrors[lineNumber].push(emailValidField)
        available = false
      }
      const emailField = await this.validateUniqueEmail({
        companyId: companyId,
        email: value.email
      })
      if (emailField !== true) {
        listErrors[lineNumber].push(emailField)
        available = false
      }
      // Validate number
      // const employeeIdField = Helper.validateNumber({ key: 'employeeId', value: value.employeeId })
      // if (employeeIdField !== true) {
      //   listErrors[lineNumber].push(employeeIdField)
      //   available = false
      // }

      // Available row
      if (available) {
        availableRows.push(value)
      }
    }
    listErrors = _omitBy(listErrors, _isEmpty)
    return {
      listErrors: listErrors,
      availableRows: availableRows
    }
  }

  protected async validateUniqueEmail(payload: any) {
    const { companyId, email } = payload
    const entity = await this.employeeRepo.first({ companyId: companyId, email: email })
    if (entity) {
      return {
        field: 'email',
        value: email,
        error: Helper._t('company.message.exceptionMessage.error_email_exist')
      }
    }
    return true
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('Employee >> getById', id)
      return await this.employeeRepo.findById(id)
    } catch (error) {
      Loggers.consoleError('Employee >> getById', error)
      throw new EmployeeException()
    }
  }

  /**
   * Throw error when user has been inactive status
   * @param user
   */
  public throwEmployeeInactive(entity) {
    if (entity.status === Config.get('constant.employee.STATUS.INACTIVE')) {
      throw new EmployeeException(ErrorCode.USER_HAS_BEEN_INACTIVE.msg, ErrorCode.USER_HAS_BEEN_INACTIVE.code)
    }
  }

  /**
   * Generate refresh token when login
   * @param entity
   * @returns
   */
  public async addRefreshTokenWhenLogin(entity) {
    // Detect user login first time or other
    const newEmployeeInfo = _clone(entity).toJSON()
    // Generate token
    // Add refreshToken
    const prepareUpdateLogin: any = {}
    _merge(prepareUpdateLogin, {
      firstTimeLogin: Config.get('constant.employee.LOGIN_DETECT.OTHER'),
      refreshToken: Helper.generateToken({ ...newEmployeeInfo, isRefreshToken: true })
    })
    _merge(newEmployeeInfo, prepareUpdateLogin)
    // Update detect login
    await this.employeeRepo.update(entity, prepareUpdateLogin)

    return newEmployeeInfo
  }
}
