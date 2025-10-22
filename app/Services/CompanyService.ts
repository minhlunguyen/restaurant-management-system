import CompanyRepo from 'App/Repositories/CompanyRepo'
import EmployeeRepo from 'App/Repositories/EmployeeRepo'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import TokenRepo from 'App/Repositories/TokenRepo'
import ReservationService from 'App/Services/ReservationService'
import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _map from 'lodash/map'
import _isNil from 'lodash/isNil'
import _find from 'lodash/find'
import _has from 'lodash/has'
import _sumBy from 'lodash/sumBy'
import _size from 'lodash/size'
import _uniqWith from 'lodash/uniqWith'
import _isEqual from 'lodash/isEqual'
import EmployeeException from 'App/Exceptions/EmployeeException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import CompanyException from 'App/Exceptions/CompanyException'
import Helper from 'App/Lib/Common/Helper'
import UserService from 'App/Services/UserService'
import Config from '@ioc:Adonis/Core/Config'
import Loggers from 'App/Lib/Utils/Loggers'
import Auth0Management from 'App/Lib/Common/Auth0Management'
import { RESERVATION_STATUS_JSON, ROLE_USER } from 'Config/constant'
import mongoose from 'mongoose'

@inject([
  'App/Repositories/CompanyRepo',
  'App/Services/UserService',
  'App/Repositories/EmployeeRepo',
  'App/Repositories/ReservationRepo',
  'App/Repositories/TokenRepo',
  'App/Services/ReservationService',
  'App/Lib/Common/Auth0Management'
])
export default class CompanyService {
  constructor(
    protected companyRepo: CompanyRepo,
    protected userService: UserService,
    protected employeeRepo: EmployeeRepo,
    protected reservationRepo: ReservationRepo,
    protected tokenRepo: TokenRepo,
    protected reservationService: ReservationService,
    protected auth0Management: Auth0Management
  ) {
    this.companyRepo = companyRepo
    this.userService = userService
    this.employeeRepo = employeeRepo
    this.reservationRepo = reservationRepo
    this.tokenRepo = tokenRepo
    this.reservationService = reservationService
    this.auth0Management = auth0Management
  }

  /**
   * Create new employee
   * @param payload
   * @returns
   */
  public async createCompany(payload: any) {
    Loggers.consoleLog('createCompany', payload)
    // Check unique email/company
    const { companyOperatorEmail } = payload
    const getByEmail = await this.getByEmail(companyOperatorEmail)
    if (!_isEmpty(getByEmail)) {
      throw new CompanyException(ErrorCode.COMPANY_EXIST.msg, ErrorCode.COMPANY_EXIST.code)
    }
    try {
      const dataUser = {
        email: payload.companyOperatorEmail,
        password: Helper.generalPassword(4, 2, 2, 1),
        role: Config.get('constant.ROLE_USER.COMPANY')
      }

      const dataMail = {
        companyName: payload.companyName,
        companyOperator: payload.companyOperator
      }

      await this.userService.createUser(dataUser, dataMail)
      //
      const entity = await this.companyRepo.insert(payload)

      return entity
    } catch (error) {
      Loggers.consoleError('createCompany error', error)
      throw new EmployeeException(ErrorCode.COMPANY_ADD.msg, ErrorCode.COMPANY_ADD.code)
    }
  }

  /**
   * Get one by email
   * @param email
   * @returns
   */
  public async getByEmail(companyOperatorEmail) {
    Loggers.consoleLog('Company >> getByEmail', companyOperatorEmail)
    try {
      return await this.companyRepo.first({ companyOperatorEmail: companyOperatorEmail })
    } catch (error) {
      Loggers.consoleError('Company >> getByEmail', error)
      throw new CompanyException()
    }
  }

  /**
   * Get by ID (with Deleted)
   * @param id
   * @returns
   */
  public async getByIdWithDeleted(id) {
    Loggers.consoleLog('Company >> getByIdWithDeleted', id)
    try {
      const entity = await this.companyRepo.findByIdWithDeleted(id)
      if (_isEmpty(entity)) {
        throw new CompanyException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Company >> getByIdWithDeleted', error)
      throw error
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    Loggers.consoleLog('Company >> getById', id)
    try {
      const entity = await this.companyRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new CompanyException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Company >> getById', error)
      throw error
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listCompanies(filter: any, paging: object) {
    Loggers.consoleLog('listCompanies', filter)
    let { keyword, order, orderBy, beginCreatedAt, endCreatedAt } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const conditionDate: object = {}
    const sort: object = {}
    try {
      const pageObj = this.companyRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.companyRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ companyName: keywordRegex }, { companyOperatorEmail: keywordRegex }]
      }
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
      if (!_isEmpty(conditionDate) || !_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionDate, conditionKeyword)
      }
      return await this.companyRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listCompanies', error)
      throw new CompanyException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listEmployeeUsage(filter: any, paging: object) {
    Loggers.consoleLog('listEmployeeUsage', filter)
    let { order, beginCreatedAt, endCreatedAt, orderBy, companyId } = filter
    const condition: object = {}
    const sort: object = {}
    try {
      const pageObj = this.companyRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        if (orderBy === 'discountAmount') {
          orderBy = 'usageAmount'
        }
        sort[orderBy] = orderFormat
      }

      const dataEmployee = await this.employeeRepo.findWithDeleted({ companyId: companyId })
      const employeeId = _map(dataEmployee, '_id')

      // Date condition
      const startOfMonth = !_isEmpty(beginCreatedAt)
        ? Helper.getSystemTime(beginCreatedAt)
        : Helper.getTimeJPToUTC(Helper.getSystemTime().startOf('month'))
      const endOfMonth = !_isEmpty(endCreatedAt)
        ? Helper.getSystemTime(endCreatedAt)
        : Helper.getTimeJPToUTC(Helper.getSystemTime().endOf('month'))

      const conditionReservation = {
        employeeName: { $in: employeeId },
        orderStatus: RESERVATION_STATUS_JSON.Arrived,
        reservationDate: { $gte: new Date(startOfMonth.format()), $lte: new Date(endOfMonth.format()) }
      }
      _merge(condition, conditionReservation)
      const arrTotal = await this.reservationRepo.aggregate([
        { $match: conditionReservation },
        {
          $group: {
            _id: 'null',
            sum_usage_amount: { $sum: '$usageAmount' },
            sum_numberOfVisitors: { $sum: '$numberOfVisitors' }
          }
        }
      ])

      const arrReservationList = await this.reservationRepo.paginate(condition, pageObj, sort)
      for (let index = 0; index < arrReservationList.data.length; index++) {
        arrReservationList.data[index] = await this.mergeRelatedInfo(arrReservationList.data[index], dataEmployee)
      }
      arrReservationList.other = arrTotal[0]
      return arrReservationList
    } catch (error) {
      Loggers.consoleError('listEmployeeUsage', error)
      throw new CompanyException()
    }
  }
  /**
   * Get relationship
   * @param reservationObject
   * @returns
   */
  public async mergeRelatedInfo(reservationObject: any, relationData: any) {
    reservationObject = reservationObject.toJSON()

    // Find Employee
    let findEmployeeInfo: any = _find(relationData, { _id: reservationObject.employeeName })

    if (!_isEmpty(findEmployeeInfo)) {
      reservationObject.fullName = Helper.getFullNameCustomer(findEmployeeInfo)
    }
    return reservationObject
  }

  /**
   * Update company profile
   * @param payload
   * @returns
   */
  public async updateCompany(payload) {
    Loggers.consoleLog('updateCompany', payload)
    try {
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { role, id, companyName } = payload
      const entity = await this.getById(id)
      if (ROLE_USER.COMPANY === role) {
        payload.tabPaymentMethod = entity.tabPaymentMethod || false
      }

      await this.companyRepo.update(entity, payload)
      if (companyName) {
        await this.auth0Management.updateUserAuth0(entity.companyOperatorEmail, companyName)
      }
      return entity
    } catch (error) {
      Loggers.consoleError('updateCompany', error)
      if (error instanceof CompanyException) {
        throw error
      }
      throw new CompanyException(ErrorCode.COMPANY_EDIT.msg, ErrorCode.COMPANY_EDIT.code)
    }
  }

  /**
   * Change tab payment method
   * @param payload
   * @returns
   */
  public async changeTabPaymentMethod(payload) {
    Loggers.consoleLog('changeTabPaymentMethod', payload)
    try {
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { id } = payload
      const entity = await this.getById(id)

      await this.companyRepo.update(entity, payload)
      return entity
    } catch (error) {
      Loggers.consoleError('changeTabPaymentMethod', error)
      if (error instanceof CompanyException) {
        throw error
      }
      throw new CompanyException(
        ErrorCode.COMPANY_CHANGE_TAB_PAYMENT_METHOD.msg,
        ErrorCode.COMPANY_CHANGE_TAB_PAYMENT_METHOD.code
      )
    }
  }

  /**
   * Delete company profile
   * @param payload
   * @returns
   */
  public async deleteCompany(payload) {
    Loggers.consoleLog('deleteCompany', payload)
    try {
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { id } = payload
      const entity = await this.getById(id)
      const employeeList = await this.employeeRepo.find({ companyId: new mongoose.Types.ObjectId(id) })

      await this.companyRepo.softDelete({ _id: id })
      await this.employeeRepo.softDelete({ companyId: new mongoose.Types.ObjectId(id) })
      await this.tokenRepo.remove({ employeeId: { $in: _map(employeeList, '_id') } })

      return entity
    } catch (error) {
      Loggers.consoleError('deleteCompany', error)
      if (error instanceof CompanyException) {
        throw error
      }
      throw new CompanyException(ErrorCode.COMPANY_DELETE.msg, ErrorCode.COMPANY_DELETE.code)
    }
  }

  public async getUsageInfo(filter: any) {
    Loggers.consoleLog('getUsageInfo', filter)
    let { companyId, beginDate, endDate } = filter
    try {
      const numOfEmployees = await this.employeeRepo.count({ companyId: companyId })
      const finalAnalysis: any = this.defineRangeDateChart(beginDate, endDate)
      const groupDate: any = {}

      // Date condition
      const startReservationDate = Helper.getSystemTime(beginDate)
      const endReservationDate = Helper.getSystemTime(endDate)

      let listReservations = await this.reservationService.getReservedByEmployeeCompany({
        companyId,
        startReservationDate,
        endReservationDate
      })
      // Convert to json
      listReservations = Helper.parseToJson(listReservations)
      // Render discount amount usage for each employee
      listReservations = _map(listReservations, (el) => ({
        ...el,
        discountAmount: (el.usageAmount * Config.get('constant.RESERVATION_DISCOUNT')) / 100
      }))

      // Group date
      for (let key in listReservations) {
        const entity = listReservations[key]
        const keyDate = Helper.getSystemTime(entity.reservationDate).format('YYYY-MM')
        if (_has(groupDate, keyDate)) {
          groupDate[keyDate].push(entity)
        } else {
          groupDate[keyDate] = [entity]
        }
      }

      // Caculation for final
      for (let key in groupDate) {
        const group = groupDate[key]
        // List employees had been used
        let listEmployeeUsed: any = _map(group, 'employeeName')
        listEmployeeUsed = _uniqWith(listEmployeeUsed, _isEqual)

        finalAnalysis[key] = {
          numberEmployeeUsed: _size(listEmployeeUsed),
          totalUsageAmount: _sumBy(group, 'usageAmount'),
          totalDiscountAmount: _sumBy(group, 'discountAmount'),
          utilizationRate: (_size(listEmployeeUsed) / numOfEmployees) * 100
        }
      }

      return finalAnalysis
    } catch (error) {
      Loggers.consoleError('getUsageInfo', error)
      throw new CompanyException()
    }
  }

  protected defineRangeDateChart(beginDate, endDate) {
    const rangeDate: any = {}
    const dateStart = Helper.getSystemTime(beginDate)
    const dateEnd = Helper.getSystemTime(endDate)
    const flag: any = dateEnd
    while (flag.diff(dateStart) >= 0) {
      rangeDate[flag.format('YYYY-MM')] = {
        numberEmployeeUsed: 0,
        totalUsageAmount: 0,
        totalDiscountAmount: 0,
        utilizationRate: 0
      }
      flag.subtract(1, 'M')
    }
    return rangeDate
  }
}
