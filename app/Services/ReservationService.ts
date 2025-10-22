import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _isEmpty from 'lodash/isEmpty'
import _uniq from 'lodash/uniq'
import _find from 'lodash/find'
import _map from 'lodash/map'
import _toString from 'lodash/toString'
import _isArray from 'lodash/isArray'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import RestaurantService from 'App/Services/RestaurantService'
import EmployeeService from 'App/Services/EmployeeService'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import EmployeeRepo from 'App/Repositories/EmployeeRepo'
import CourseRepo from 'App/Repositories/CourseRepo'
import BillRepo from 'App/Repositories/BillRepo'
import BillCompanyRepo from 'App/Repositories/BillCompanyRepo'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import VacantSeatService from 'App/Services/VacantSeatService'
import ErrorCode from 'App/Exceptions/ErrorCode'
import ReservationException from 'App/Exceptions/ReservationException'
import RestaurantReservationCancelled from 'App/Lib/Mailer/RestaurantReservationCancelled'
import RestaurantReservationChanged from 'App/Lib/Mailer/RestaurantReservationChanged'
import RestaurantReservationCompleted from 'App/Lib/Mailer/RestaurantReservationCompleted'
import EmployeeReservationCompleted from 'App/Lib/Mailer/EmployeeReservationCompleted'
import QuestionnaireMailer from 'App/Lib/Mailer/QuestionnaireMailer'
import { KeyValue } from 'App/TypeMap/InterfaceCommon'

import Loggers from 'App/Lib/Utils/Loggers'
import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
import {
  BILL_STATUS_JSON,
  RESERVATION_STATUS_JSON,
  datetime,
  BILL_COMPANY_STATUS_JSON,
  ROLE_USER,
  PURPOSE_TEXT,
  PAYMENT_METHOD_TEXT
} from 'Config/constant'
import util from 'util'
import ConvertUtil from 'App/Lib/Common/ConvertUtil'
import mongoose from 'mongoose'
import CourseException from 'App/Exceptions/CourseException'
import moment from 'moment'
import ReservationModel from 'App/Models/ReservationModel'
import EmployeeReservationCancelled from 'App/Lib/Mailer/EmployeeReservationCancelled'

@inject([
  'App/Repositories/ReservationRepo',
  'App/Repositories/EmployeeRepo',
  'App/Repositories/CourseRepo',
  'App/Repositories/BillRepo',
  'App/Repositories/BillCompanyRepo',
  'App/Repositories/CompanyRepo',
  'App/Repositories/RestaurantRepo',
  'App/Repositories/VacantSeatRepo',
  'App/Services/RestaurantService',
  'App/Services/EmployeeService',
  'App/Services/VacantSeatService'
])
export default class ReservationService {
  constructor(
    protected reservationRepo: ReservationRepo,
    protected employeeRepo: EmployeeRepo,
    protected courseRepo: CourseRepo,
    protected billRepo: BillRepo,
    protected billCompanyRepo: BillCompanyRepo,
    protected companyRepo: CompanyRepo,
    protected restaurantRepo: RestaurantRepo,
    protected vacantSeatRepo: VacantSeatRepo,
    protected restaurantService: RestaurantService,
    protected employeeService: EmployeeService,
    protected vacantSeatService: VacantSeatService
  ) {
    this.reservationRepo = reservationRepo
    this.employeeRepo = employeeRepo
    this.courseRepo = courseRepo
    this.billRepo = billRepo
    this.billCompanyRepo = billCompanyRepo
    this.restaurantRepo = restaurantRepo
    this.companyRepo = companyRepo
    this.vacantSeatRepo = vacantSeatRepo
    this.restaurantService = restaurantService
    this.employeeService = employeeService
    this.vacantSeatService = vacantSeatService
  }

  /**
   * Create new reservation
   * @param payload
   * @returns
   */
  public async createReservation(payload) {
    try {
      Loggers.consoleLog('create reservation', payload)
      //Step 1 Check seatId
      if (_isNil(payload.seatId) || !payload.seatId) {
        throw new ReservationException(ErrorCode.VACANT_SEAT_NOT_FOUND.msg, ErrorCode.VACANT_SEAT_NOT_FOUND.code)
      }

      let vacantSeatEntity: any = await this.vacantSeatRepo.first({ _id: payload.seatId }, [
        '_id',
        'type',
        'restaurantId',
        'numberOfPeopleAccepted',
        'receptionStartTime',
        'timeLimit',
        'seatName',
        'designatedCourse'
      ])

      if (_isEmpty(vacantSeatEntity) || _isNil(vacantSeatEntity)) {
        throw new ReservationException(ErrorCode.VACANT_SEAT_NOT_FOUND.msg, ErrorCode.VACANT_SEAT_NOT_FOUND.code)
      }
      if (
        _isNil(vacantSeatEntity?.designatedCourse) ||
        _isEmpty(payload.menu) ||
        payload.menu !== vacantSeatEntity?.designatedCourse.toString()
      ) {
        throw new ReservationException(ErrorCode.VACANT_SEAT_NOT_FOUND.msg, ErrorCode.VACANT_SEAT_NOT_FOUND.code)
      }

      const payloadAvailableVacant = {
        restaurantId: payload.restaurantId,
        date: Helper.getSystemTime(payload.visitingDate, 'YYYY/MM/DD HH:mm:ss').format(datetime.YEAR_MONTH_DATE),
        time: payload.visitingTime,
        seatId: payload.seatId
      }
      const seatBooking = await this.checkBookingSeatReservation(payloadAvailableVacant)

      if (!_isEmpty(seatBooking)) {
        throw new ReservationException(ErrorCode.VACANT_SEAT_HAS_BOOKED.msg, ErrorCode.VACANT_SEAT_HAS_BOOKED.code)
      }

      vacantSeatEntity = vacantSeatEntity.toJSON()

      // Step 2: Parse data for vacant seat history
      const rangeVisiting: any = Helper.availableRangeVisitingTime(payload.visitingTime, vacantSeatEntity.timeLimit)

      _merge(vacantSeatEntity, { rangeVisiting: rangeVisiting })
      _merge(payload, { vacantSeatInfo: vacantSeatEntity })

      // Insert new reservation
      const resultCondition = await this.restaurantService.checkRestaurantConditionReservation(payload)

      if (!resultCondition) {
        throw new ReservationException(ErrorCode.RESERVATION_ADD.msg, ErrorCode.RESERVATION_ADD.code)
      }
      if (payload.menu) {
        const courseInfo: KeyValue = await this.courseRepo.first({ _id: payload.menu })
        if (_isEmpty(courseInfo)) {
          throw new CourseException()
        }
        const priceAfterDiscount = parseInt(Helper.priceAfterDiscount(courseInfo.coursePrice))
        const bookingInfo = {
          coursePrice: priceAfterDiscount,
          bookingPrice: priceAfterDiscount * payload.numberOfVisitors
        }
        _merge(payload, { bookingInfo: bookingInfo })
      }
      const visitingTimeToString = payload.visitingDate
      payload.visitingDate = Helper.getSystemTime(visitingTimeToString, 'YYYY/MM/DD HH:mm:ss')
      const row = await this.reservationRepo.insert(payload)

      // Send email notifycation to restaurant
      await this.sendReservationCompleted(payload, row)

      return row
    } catch (error) {
      Loggers.consoleError('create reservation error', error)
      if (_isNil(error.code)) {
        throw new ReservationException(ErrorCode.RESERVATION_ADD.msg, ErrorCode.RESERVATION_ADD.code)
      }
      throw error
    }
  }

  public async checkBookingSeatReservation(filters: any) {
    const { date, time, restaurantId, seatId } = filters
    const aggregate: any = [
      {
        $addFields: {
          onlyDate: {
            $dateToString: {
              format: '%Y/%m/%d',
              date: '$visitingDate'
            }
          },
          rangeVisiting: '$vacantSeatInfo.rangeVisiting',
          seatId: '$vacantSeatInfo._id'
        }
      },
      {
        $match: {
          $and: [
            { restaurantId: new mongoose.Types.ObjectId(restaurantId) },
            { orderStatus: RESERVATION_STATUS_JSON.Reserved },
            { rangeVisiting: time },
            { onlyDate: date },
            { seatId: new mongoose.Types.ObjectId(seatId) }
          ]
        }
      },
      {
        $project: {
          numberOfVisitors: 1,
          visitingTime: 1,
          seatType: 1,
          onlyDate: 1,
          vacantSeatInfo: 1
        }
      }
    ]

    const listReservedWithConditions: any = await ReservationModel.aggregate(aggregate)
    return listReservedWithConditions
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listReservations(filter: any, paging: object, getRelation?: Object, getFields?: Object) {
    Loggers.consoleLog('listReservations', filter)
    let {
      keyword,
      beginCreatedAt,
      endCreatedAt,
      order,
      orderBy,
      restaurantId,
      orderStatus,
      paymentMethod,
      employeeName,
      whereOption,
      searchOption,
      whereOrOption,
      role
    } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const conditionDate: object = {}
    const sort: object = {}

    try {
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      if (restaurantId) {
        _merge(condition, { restaurantId: restaurantId })
      }

      if (JSON.parse(searchOption)) {
        const now = Helper.getSystemTime().toDate()
        whereOption = {
          visitingDate: { $lte: now },
          usageAmount: null
        }
      }

      // Date condition
      if (!_isEmpty(beginCreatedAt) || !_isEmpty(endCreatedAt)) {
        conditionDate['visitingDate'] = {}
        if (!_isEmpty(beginCreatedAt)) {
          _merge(conditionDate['visitingDate'], { $gte: Helper.getSystemTime(beginCreatedAt) })
        }
        if (!_isEmpty(endCreatedAt)) {
          _merge(conditionDate['visitingDate'], { $lte: Helper.getSystemTime(endCreatedAt) })
        }
      }
      if (!_isEmpty(orderStatus)) {
        _merge(condition, { orderStatus: orderStatus })
      }

      if (!_isEmpty(paymentMethod)) {
        _merge(condition, { paymentMethod: paymentMethod })
      }

      if (employeeName) {
        _merge(condition, { employeeName: new mongoose.Types.ObjectId(employeeName) })
      }

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let arrName = keyword.trim().split(' ')
        arrName = arrName.map((el) => this.reservationRepo.makeRegex(el))
        // Search employee
        const dataEmployee = await this.employeeRepo.findWithDeleted({
          $or: [{ lastName: { $in: arrName } }, { firstName: { $in: arrName } }]
        })
        const employeeId = _map(dataEmployee, '_id')
        // Search company
        const dataCompany = await this.companyRepo.findWithDeleted({
          $or: [{ companyName: { $in: arrName } }]
        })
        const companyId = _map(dataCompany, '_id')
        // Search restaurant
        const dataRestaurant = await this.restaurantRepo.findWithDeleted({
          $or: [{ name: { $in: arrName } }]
        })
        const restaurantId = _map(dataRestaurant, '_id')
        // Condition search
        conditionKeyword['$or'] = []
        if (!_isEmpty(employeeId)) {
          conditionKeyword['$or'].push({ employeeName: { $in: employeeId } })
        }
        if (!_isEmpty(companyId)) {
          conditionKeyword['$or'].push({ companyId: { $in: companyId } })
        }
        if (!_isEmpty(restaurantId)) {
          conditionKeyword['$or'].push({ restaurantId: { $in: restaurantId } })
        }
      }

      if (!_isEmpty(conditionDate) || !_isEmpty(conditionKeyword) || !_isEmpty(whereOption)) {
        condition['$and'] = []

        if (!_isEmpty(conditionDate)) {
          condition['$and'].push(conditionDate)
        }
        if (!_isEmpty(conditionKeyword)) {
          condition['$and'].push(conditionKeyword)
        }
        if (!_isEmpty(whereOption)) {
          condition['$and'].push(whereOption)
        }
      }
      if (!_isEmpty(whereOrOption)) {
        condition['$or'] = whereOrOption
      }

      const listReservation = await this.reservationRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listReservation.data, getRelation, getFields, role)
        for (let index = 0; index < listReservation.data.length; index++) {
          listReservation.data[index] = await this.mergeRelatedInfo(listReservation.data[index], relationData)
        }
      }
      return listReservation
    } catch (error) {
      Loggers.consoleError('listReservations', error)
      throw new ReservationException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async billList(filter: any, paging: object, getRelation?: any) {
    Loggers.consoleLog('billList', filter)
    let { keyword, order, orderBy, restaurantId, role } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}

    try {
      const pageObj = this.billRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { restaurantId: restaurantId })

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.billRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }]
      }

      if (!_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionKeyword)
      }
      const billList = await this.billRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(billList.data, getRelation, null, role)
        for (let index = 0; index < billList.data.length; index++) {
          billList.data[index] = await this.mergeRelatedInfo(billList.data[index], relationData)
        }
      }

      return billList
    } catch (error) {
      Loggers.consoleError('billList', error)
      throw new ReservationException(ErrorCode.LIST_BILL_RESTAURANT.msg, ErrorCode.LIST_BILL_RESTAURANT.code)
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param filter
   * @param paging
   * @param getRelation
   * @returns
   */
  public async listConfirmPayment(filter: any, paging: object, getRelation?: Object) {
    Loggers.consoleLog('listConfirmPayment', filter)
    let { beginDate, endDate, order, orderBy, restaurantId, role } = filter
    const sort: object = {}

    try {
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      const condition = await Helper.conditionBill(restaurantId, beginDate, endDate)

      const listReservation = await this.reservationRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listReservation.data, getRelation, null, role)
        for (let index = 0; index < listReservation.data.length; index++) {
          listReservation.data[index] = await this.mergeRelatedInfo(listReservation.data[index], relationData)
        }
      }

      const billData = await this.billRepo.find({
        restaurantId: restaurantId,
        monthBill: moment(condition.paymentDate.$lte).format('YYYY-MM')
      })

      const enableGenerateBill =
        _isEmpty(billData) &&
        !_isEmpty(listReservation.data) &&
        moment(condition.paymentDate.$lte).isBefore(Helper.getSystemTime())
          ? true
          : false

      listReservation.other = {
        enableGenerateBill: enableGenerateBill
      }

      return listReservation
    } catch (error) {
      Loggers.consoleError('listReservations', error)
      throw new ReservationException(ErrorCode.CONFIRM_BILL.msg, ErrorCode.CONFIRM_BILL.code)
    }
  }

  /**
   * List bill company
   * @param HttpContextContract
   */
  public async listBillCompany(filter: any, paging: object, getRelation?: Object) {
    Loggers.consoleLog('listBillCompany', filter)
    let { order, orderBy, keyword, role } = filter
    let sort: object = {}
    let companyIdList: Array<any> = []
    const condition: object = {}

    try {
      const pageObj = this.billRepo.makePagingPayload(paging)
      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.companyRepo.makeRegex(keyword)
        const dataCompany = await this.companyRepo.findWithDeleted({ companyName: { $in: [keywordRegex] } })
        companyIdList = _map(dataCompany, '_id')
        _merge(condition, { companyId: { $in: companyIdList } })
      }

      const billData = await this.billRepo.find({
        status: { $in: [BILL_STATUS_JSON.InApp, BILL_STATUS_JSON.Paid] }
      })
      const billIdList = _map(billData, '_id')

      _merge(condition, { billId: { $in: billIdList } })
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = Helper.getOrderSort(order)
      }
      const conditionSum = [
        {
          $addFields: {
            monthBill: { $dateToString: { format: '%Y-%m', date: '$paymentDate' } }
          }
        },
        {
          $match: condition
        },
        {
          $group: {
            _id: { companyId: '$companyId', monthBill: '$monthBill' },
            totalUsageAmount: { $sum: '$usageAmount' }
          }
        },
        { $sort: sort ? sort : { '_id.monthBill': -1, sum_usage_amount: 1 } }
      ]
      const billCompany = await this.reservationRepo.paginateAggregate(conditionSum, pageObj)
      billCompany.data = _map(billCompany.data, (el) => ({
        ...el,
        companyId: _get(el, '_id').companyId,
        monthBill: _get(el, '_id').monthBill,
        _id: _get(el, '_id').companyId
      }))
      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(billCompany.data, getRelation, null, role)
        for (let index = 0; index < billCompany.data.length; index++) {
          billCompany.data[index] = await this.mergeRelatedInfo(JSON.stringify(billCompany.data[index]), relationData)
        }
      }
      return billCompany
    } catch (error) {
      Loggers.consoleError('listBillCompany', error)
      throw new ReservationException(ErrorCode.LIST_BILL_COMPANY.msg, ErrorCode.LIST_BILL_COMPANY.code)
    }
  }

  /**
   * List bill restaurant
   * @param HttpContextContract
   */
  public async listBillRestaurant(filter: any, paging: object, getRelation?: Object) {
    Loggers.consoleLog('listBillRestaurant', filter)
    let { order, orderBy, keyword, role } = filter
    const condition: object = {}
    const sort: object = {}

    try {
      const pageObj = this.billRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.restaurantRepo.makeRegex(keyword)
        const dataRestaurant = await this.restaurantRepo.findWithDeleted({ name: { $in: [keywordRegex] } })
        let restaurantIdList = _map(dataRestaurant, '_id')
        _merge(condition, { restaurantId: { $in: restaurantIdList } })
      }
      _merge(condition, { status: { $in: [BILL_STATUS_JSON.InApp, BILL_STATUS_JSON.Paid] } })

      const billList = await this.billRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(billList.data, getRelation, null, role)
        for (let index = 0; index < billList.data.length; index++) {
          billList.data[index] = await this.mergeRelatedInfo(billList.data[index], relationData)
        }
      }

      return billList
    } catch (error) {
      Loggers.consoleError('listBillRestaurant', error)
      throw new ReservationException(ErrorCode.LIST_BILL_RESTAURANT.msg, ErrorCode.LIST_BILL_RESTAURANT.code)
    }
  }

  /**
   * List bill restaurant detail
   * @param HttpContextContract
   */
  public async listBillRestaurantDetail(billId: string, filter: any, paging: object, getRelation?: Object) {
    Loggers.consoleLog('listBillRestaurantDetail', filter)
    let { order, orderBy, role } = filter
    const condition: object = {}
    const sort: object = {}

    try {
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { billId: billId })

      const reservationList = await this.reservationRepo.paginate(condition, pageObj, sort)
      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(reservationList.data, getRelation, null, role)
        for (let index = 0; index < reservationList.data.length; index++) {
          reservationList.data[index] = await this.mergeRelatedInfo(reservationList.data[index], relationData)
        }
      }
      const billData = await this.billRepo.find({
        _id: billId
      })
      reservationList.other = billData[0]
      return reservationList
    } catch (error) {
      Loggers.consoleError('listBillRestaurantDetail', error)
      throw new ReservationException(ErrorCode.BILL_DETAIL_RESTAURANT.msg, ErrorCode.BILL_DETAIL_RESTAURANT.code)
    }
  }

  /**
   * List bill company detail
   * @param HttpContextContract
   */
  public async listBillCompanyDetail(idMonth: string, filter: any, paging: object, getRelation?: Object) {
    //This Function used by export PDF and List Bill Detail
    Loggers.consoleLog('listBillCompanyDetail', filter)
    let { order, orderBy, role } = filter
    const condition: object = {}
    const sort: object = {}

    try {
      const arrCondition = idMonth.split('+')
      const companyId = arrCondition[0]
      const billMonth = arrCondition[1]
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      const startOfMonth = !_isEmpty(billMonth)
        ? Helper.getSystemTime(billMonth).startOf('month')
        : Helper.getSystemTime().startOf('month')
      const endOfMonth = !_isEmpty(billMonth)
        ? Helper.getSystemTime(billMonth).endOf('month')
        : Helper.getSystemTime().endOf('month')

      const billData = await this.billRepo.find({
        status: { $in: [BILL_STATUS_JSON.InApp, BILL_STATUS_JSON.Paid] }
      })
      const billIdList = _map(billData, '_id')

      _merge(condition, {
        billId: { $in: billIdList },
        companyId: companyId,
        paymentDate: { $gte: startOfMonth, $lte: endOfMonth }
      })

      const reservationList = await this.reservationRepo.paginate(condition, pageObj, sort)
      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(reservationList.data, getRelation, null, role)
        for (let index = 0; index < reservationList.data.length; index++) {
          reservationList.data[index] = await this.mergeRelatedInfo(reservationList.data[index], relationData)
        }
      }

      return reservationList
    } catch (error) {
      Loggers.consoleError('listBillCompanyDetail', error)
      throw new ReservationException(ErrorCode.BILL_DETAIL_COMPANY.msg, ErrorCode.BILL_DETAIL_COMPANY.code)
    }
  }

  /**
   * Get relationship
   * @param reservationObject
   * @returns
   */
  public async mergeRelatedInfo(reservationObject: any, relationData: any) {
    reservationObject = Helper.isJsonString(reservationObject)
      ? JSON.parse(reservationObject)
      : reservationObject.toJSON()

    // Find Employee
    let findEmployeeInfo: any = _find(relationData.employeeInfo, {
      _id: reservationObject.employeeName
    })

    if (!_isEmpty(findEmployeeInfo)) {
      reservationObject.fullName = Helper.getFullNameCustomer(findEmployeeInfo)
      _merge(reservationObject, { employeeInfo: findEmployeeInfo })
    }

    // Find courseInfo
    let findCourseInfo: any = _find(relationData.courseInfo, {
      _id: reservationObject.menu
    })
    if (!_isEmpty(findCourseInfo)) {
      _merge(reservationObject, { courseInfo: findCourseInfo })
    }
    if (reservationObject.visitingDate) {
      reservationObject.visitingDate = Helper.getSystemTime(reservationObject.visitingDate)
    }

    // Find Restaurant
    let findRestaurantInfo: any = _find(relationData.restaurantInfo, {
      _id: reservationObject.restaurantId
    })

    if (!_isEmpty(findRestaurantInfo)) {
      _merge(reservationObject, { restaurantInfo: findRestaurantInfo })
    }

    // Find Company
    let findCompanyInfo: any = _find(relationData.companyInfo, {
      _id: new mongoose.Types.ObjectId(reservationObject.companyId)
    })

    if (!_isEmpty(findCompanyInfo)) {
      _merge(reservationObject, { companyInfo: findCompanyInfo })
    }
    // Find Bill
    let findBillInfo: any = _find(relationData.billInfo, {
      _id: new mongoose.Types.ObjectId(reservationObject.billId)
    })

    if (!_isEmpty(findBillInfo)) {
      findBillInfo = findBillInfo.toJSON()
      _merge(reservationObject, { billInfo: findBillInfo })
    }
    // Find Bill Company Info
    let findBillCompanyInfo: any = _find(relationData.billCompanyInfo, {
      companyId: new mongoose.Types.ObjectId(reservationObject.companyId),
      monthBill: reservationObject.monthBill
    })

    if (!_isEmpty(findBillCompanyInfo)) {
      findBillCompanyInfo = findBillCompanyInfo.toJSON()
      _merge(reservationObject, { billCompanyInfo: findBillCompanyInfo })
    }
    return reservationObject
  }

  /**
   * Get relationship date with order item
   * @param reservationObject
   * @param getRelation
   * @returns
   */
  public async getRelation(reservationObject: any, getRelation?: Object, getFields?: any, getRole?: string) {
    let relatedObjectId: any

    // Prepare conditions
    if (_isArray(reservationObject)) {
      relatedObjectId = {
        employeeId: _uniq(
          _map(reservationObject, function (entity) {
            return _toString(entity.employeeName)
          })
        ),
        courseId: _uniq(
          _map(reservationObject, function (entity) {
            return _toString(entity.menu)
          })
        ),
        restaurantId: _uniq(
          _map(reservationObject, function (entity) {
            return _toString(entity.restaurantId)
          })
        ),
        companyId: _uniq(
          _map(reservationObject, function (entity) {
            return _toString(entity.companyId)
          })
        ),
        billId: _map(reservationObject, 'billId'),
        monthBill: _map(reservationObject, 'monthBill')
      }
    } else {
      reservationObject = reservationObject.toJSON()
      relatedObjectId = {
        employeeId: [reservationObject.employeeName],
        courseId: [reservationObject.menu],
        restaurantId: [reservationObject.restaurantId],
        companyId: [reservationObject.companyId],
        billId: [reservationObject.billId],
        monthBill: [reservationObject.monthBill]
      }
    }

    const relationData: any = {}
    let { employeeId, courseId, restaurantId, companyId, billId, monthBill } = relatedObjectId

    if (_isEmpty(getRelation)) {
      return relationData
    }

    if (_get(getRelation, 'employee', false) && !_isEmpty(employeeId)) {
      let employeeFields = { lastName: 1, firstName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.employee)) {
        employeeFields = getFields.employee
      }
      employeeId = _map(employeeId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.employeeInfo = await this.employeeRepo.findWithDeleted(
          { _id: { $in: employeeId } },
          undefined,
          employeeFields
        )
      } else {
        relationData.employeeInfo = await this.employeeRepo.find(
          { _id: { $in: employeeId } },
          undefined,
          employeeFields
        )
      }
    }
    if (_get(getRelation, 'course', false) && !_isEmpty(courseId)) {
      let courseFields = { courseName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.course)) {
        courseFields = getFields.course
      }
      courseId = _map(courseId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.courseInfo = await this.courseRepo.findWithDeleted(
          { _id: { $in: courseId } },
          undefined,
          courseFields
        )
      } else {
        relationData.courseInfo = await this.courseRepo.find({ _id: { $in: courseId } }, undefined, courseFields)
      }
    }
    if (_get(getRelation, 'restaurant', false) && !_isEmpty(restaurantId)) {
      let restaurantFields = { name: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.restaurant)) {
        restaurantFields = getFields.restaurant
      }
      restaurantId = _map(restaurantId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.restaurantInfo = await this.restaurantRepo.findWithDeleted(
          { _id: { $in: restaurantId } },
          undefined,
          restaurantFields
        )
      } else {
        relationData.restaurantInfo = await this.restaurantRepo.find(
          { _id: { $in: restaurantId } },
          undefined,
          restaurantFields
        )
      }
    }
    if (_get(getRelation, 'company', false) && !_isEmpty(companyId)) {
      let companyFields = { companyName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.company)) {
        companyFields = getFields.company
      }
      companyId = _map(companyId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.companyInfo = await this.companyRepo.findWithDeleted(
          { _id: { $in: companyId } },
          undefined,
          companyFields
        )
      } else {
        relationData.companyInfo = await this.companyRepo.find({ _id: { $in: companyId } }, undefined, companyFields)
      }
    }
    if (_get(getRelation, 'bill', false) && !_isEmpty(billId)) {
      let billFields = { status: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.bill)) {
        billFields = getFields.bill
      }
      relationData.billInfo = await this.billRepo.find({ _id: { $in: billId } }, undefined, billFields)
    }
    if (_get(getRelation, 'billCompany', false) && !_isEmpty(companyId) && !_isEmpty(monthBill)) {
      let billCompanyFields = { status: 1, monthBill: 1, companyId: 1, _id: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.bill)) {
        billCompanyFields = getFields.bill
      }
      relationData.billCompanyInfo = await this.billCompanyRepo.find(
        {
          companyId: { $in: companyId },
          monthBill: { $in: monthBill }
        },
        undefined,
        billCompanyFields
      )
    }
    return relationData
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id, getRelation?: Object, getRole?: string) {
    try {
      let reservation: Object = await this.reservationRepo.findById(id)
      if (_isEmpty(reservation)) {
        throw new ReservationException()
      }

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(reservation, getRelation, null, getRole)
        reservation = await this.mergeRelatedInfo(reservation, relationData)
      }

      return reservation
    } catch (error) {
      throw error
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async billReservationOfCompanyDownload(id, getRelation?: Object, getRole?: string) {
    try {
      let reservation: Object = await this.reservationRepo.findById(id)
      if (_isEmpty(reservation)) {
        throw new ReservationException()
      }

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(reservation, getRelation, null, getRole)
        reservation = await this.mergeRelatedInfo(reservation, relationData)
      }

      return reservation
    } catch (error) {
      throw error
    }
  }

  /**
   * Change status reservation
   * @param payload
   * @returns
   */
  public async changeStatusReservation(payload) {
    try {
      Loggers.consoleLog('changeStatusReservation', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      if (!Object.values(Config.get('constant.RESERVATION_STATUS_JSON')).includes(payload.status)) {
        throw new ReservationException(
          ErrorCode.RESERVATION_CHANGE_STATUS.msg,
          ErrorCode.RESERVATION_CHANGE_STATUS.code
        )
      }
      const data = {
        orderStatus: payload.status
      }
      await this.reservationRepo.update(entity, data)

      // Send email when change status to cancelled
      await this.sendReservationCancelled(payload, entity)

      return entity
    } catch (error) {
      Loggers.consoleError('changeStatusReservation', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.RESERVATION_CHANGE_STATUS.msg,
        error.code || ErrorCode.RESERVATION_CHANGE_STATUS.code
      )
    }
  }

  /**
   * Change status bill to In-app
   * @param payload
   * @returns
   */
  public async billChangeToInApp(payload) {
    try {
      Loggers.consoleLog('billChangeToInApp', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.billRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new ReservationException(ErrorCode.BILL_NOT_FOUND.msg, ErrorCode.BILL_NOT_FOUND.code)
      }
      if (BILL_STATUS_JSON.InApp !== payload.status || entity.status !== BILL_STATUS_JSON.PreApp) {
        throw new ReservationException(ErrorCode.BILL_CHANGE_STATUS.msg, ErrorCode.BILL_CHANGE_STATUS.code)
      }
      const data = {
        status: payload.status
      }
      await this.billRepo.update(entity, data)
      return entity
    } catch (error) {
      Loggers.consoleError('billChangeToInApp', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.BILL_CHANGE_STATUS.msg,
        error.code || ErrorCode.BILL_CHANGE_STATUS.code
      )
    }
  }

  /**
   * Change status bill to paid
   * @param payload
   * @returns
   */
  public async billChangeToPaid(payload) {
    try {
      Loggers.consoleLog('billChangeToPaid', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.billRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new ReservationException(ErrorCode.BILL_NOT_FOUND.msg, ErrorCode.BILL_NOT_FOUND.code)
      }
      if (BILL_STATUS_JSON.Paid !== payload.status || entity.status !== BILL_STATUS_JSON.InApp) {
        throw new ReservationException(ErrorCode.BILL_CHANGE_STATUS.msg, ErrorCode.BILL_CHANGE_STATUS.code)
      }
      const data = {
        status: BILL_STATUS_JSON.Paid
      }
      await this.billRepo.update(entity, data)
      return entity
    } catch (error) {
      Loggers.consoleError('billChangeToPaid', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.BILL_CHANGE_STATUS.msg,
        error.code || ErrorCode.BILL_CHANGE_STATUS.code
      )
    }
  }

  /**
   * Change status company bill to paid
   * @param payload
   * @returns
   */
  public async billCompanyToPaid(payload) {
    try {
      Loggers.consoleLog('billCompanyToPaid', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.billCompanyRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new ReservationException(ErrorCode.BILL_NOT_FOUND.msg, ErrorCode.BILL_NOT_FOUND.code)
      }

      if (BILL_COMPANY_STATUS_JSON.PaidIn !== payload.status || entity.status !== BILL_COMPANY_STATUS_JSON.InProgress) {
        throw new ReservationException(ErrorCode.BILL_CHANGE_STATUS.msg, ErrorCode.BILL_CHANGE_STATUS.code)
      }
      const data = {
        status: BILL_COMPANY_STATUS_JSON.PaidIn
      }
      await this.billCompanyRepo.update(entity, data)
      return entity
    } catch (error) {
      Loggers.consoleError('billCompanyToPaid', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.BILL_CHANGE_STATUS.msg,
        error.code || ErrorCode.BILL_CHANGE_STATUS.code
      )
    }
  }

  /**
   * Change status bill to paid
   * @param payload
   * @returns
   */
  public async billCompanyToProgress(payload) {
    try {
      Loggers.consoleLog('billCompanyToProgress', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { monthBill, companyId, totalUsageAmount } = payload
      const entity = await this.billCompanyRepo.find({
        companyId: companyId,
        monthBill: Helper.getSystemTime(monthBill).format('YYYY-MM')
      })

      if (!_isEmpty(entity) || _isNil(monthBill) || _isNil(companyId) || _isNil(totalUsageAmount)) {
        throw new ReservationException(ErrorCode.BILL_CHANGE_STATUS.msg, ErrorCode.BILL_CHANGE_STATUS.code)
      }

      const billCompanyObject = await this.billCompanyRepo.insert({
        monthBill: monthBill,
        companyId: companyId,
        totalUsageAmount: totalUsageAmount,
        status: BILL_COMPANY_STATUS_JSON.InProgress
      })
      const startOfMonth = Helper.getSystemTime(monthBill).startOf('month')
      const endOfMonth = Helper.getSystemTime(monthBill).endOf('month')
      const conditionBill = {
        companyId: companyId,
        paymentDate: { $gte: startOfMonth, $lte: endOfMonth },
        billId: { $exists: true, $ne: null }
      }

      await this.reservationRepo.updateMany(conditionBill, { $set: { billCompanyId: billCompanyObject._id } })
      return billCompanyObject
    } catch (error) {
      Loggers.consoleError('billCompanyToProgress', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.BILL_CHANGE_STATUS.msg,
        error.code || ErrorCode.BILL_CHANGE_STATUS.code
      )
    }
  }

  /**
   * Change status reservation
   * @param payload
   * @returns
   */
  public async changeAmountReservation(payload) {
    try {
      Loggers.consoleLog('changeAmountReservation', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      if (![RESERVATION_STATUS_JSON.Reserved, RESERVATION_STATUS_JSON.Arrived].includes(_get(entity, 'orderStatus'))) {
        throw new ReservationException(
          ErrorCode.RESERVATION_CHANGE_AMOUNT.msg,
          ErrorCode.RESERVATION_CHANGE_AMOUNT.code
        )
      }
      const data = {
        usageAmount: payload.usageAmount,
        numberOfVisitors: payload.numberOfVisitors,
        paymentDate: Helper.getSystemTime().format(datetime.YEAR_MONTH_DATE_HOUR),
        orderStatus: RESERVATION_STATUS_JSON.Arrived
      }
      await this.reservationRepo.update(entity, data)

      // Send email when info has been changed
      await this.sendReservationChanged(payload, entity)
      // Send email questionnaire
      await this.sendQuestionnaireMail(payload, entity)

      return entity
    } catch (error) {
      Loggers.consoleError('changeAmountReservation', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.RESERVATION_CHANGE_AMOUNT.msg,
        error.code || ErrorCode.RESERVATION_CHANGE_AMOUNT.code
      )
    }
  }

  /**
   * Update reservation
   * @param payload
   * @returns
   */
  public async updateReservation(payload) {
    Loggers.consoleLog('updateReservation', payload)
    try {
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.reservationRepo.update(entity, payload)

      // Send email when info has been changed
      await this.sendReservationChanged(payload, entity)

      return entity
    } catch (error) {
      Loggers.consoleError('updateReservation', error)
      if (error instanceof ReservationException) {
        throw error
      }
      throw new ReservationException(
        error.message || ErrorCode.RESERVATION_EDIT.msg,
        error.code || ErrorCode.RESERVATION_EDIT.code
      )
    }
  }

  public async getReservedByEmployeeCompany(payload: any) {
    const { companyId, startReservationDate, endReservationDate } = payload
    const conditions: any = {
      orderStatus: RESERVATION_STATUS_JSON.Arrived,
      companyId: companyId,
      reservationDate: {
        $gte: startReservationDate,
        $lte: endReservationDate
      }
    }
    const list: any = await this.reservationRepo.find(conditions)
    return list
  }

  /**
   * Send an email reservation when create complete
   * @param payload
   * @param reservationEntity
   */
  protected async sendReservationCompleted(payload: any, reservationEntity: any) {
    try {
      const { orderStatus } = payload

      // Send email notification to restaurant
      if (RESERVATION_STATUS_JSON.Reserved === orderStatus) {
        const data: any = await this.prepareEmailData(payload, reservationEntity)
        // Send to restaurant
        const restaurantReservationCompleted = new RestaurantReservationCompleted(data.restaurantEmail, data)
        // Send to employee
        const employeeReservationCompleted = new EmployeeReservationCompleted(data.employeeEmail, data)
        // Begin send
        await Promise.all([restaurantReservationCompleted.sendMail(), employeeReservationCompleted.sendMail()])
      }
    } catch (error) {
      throw error
    }
  }

  /**
   * Send an email reservation when cancelled
   * @param payload
   * @param reservationEntity
   */
  protected async sendReservationCancelled(payload: any, reservationEntity: any) {
    try {
      const { status: orderStatus } = payload
      _merge(payload, {
        employeeName: reservationEntity.employeeName,
        restaurantId: reservationEntity.restaurantId
      })

      // Send email notifycation to restaurant
      if (RESERVATION_STATUS_JSON.Canceled === orderStatus) {
        const data: any = await this.prepareEmailData(payload, reservationEntity)
        // Send to restaurant
        const restaurantReservationCancelled = new RestaurantReservationCancelled(data.restaurantEmail, data)
        // Send to employee
        const employeeReservationCancelled = new EmployeeReservationCancelled(data.employeeEmail, data)
        // Begin send
        await Promise.all([restaurantReservationCancelled.sendMail(), employeeReservationCancelled.sendMail()])
      }
    } catch (error) {
      throw error
    }
  }

  /**
   * Send an email reservation when info changed
   * @param payload
   * @param reservationEntity
   */
  protected async sendReservationChanged(payload: any, reservationEntity: any) {
    try {
      _merge(payload, {
        employeeName: reservationEntity.employeeName,
        restaurantId: reservationEntity.restaurantId
      })

      // Send email notifycation to restaurant
      const data: any = await this.prepareEmailData(payload, reservationEntity)
      const restaurantReservationChanged = new RestaurantReservationChanged(data.restaurantEmail, data)
      await restaurantReservationChanged.sendMail()
    } catch (error) {
      throw error
    }
  }

  /**
   * Send an email questionnaire
   * @param payload
   * @param reservationEntity
   */
  protected async sendQuestionnaireMail(payload, reservationEntity: any) {
    try {
      // Get restaurant info
      const restaurantInfo: any = await this.restaurantService.getById(reservationEntity.restaurantId)
      // Get employee info
      const employeeInfo: any = await this.employeeService.getById(reservationEntity.employeeName)

      // Send email notification to employee
      const url = util.format(Config.get('mailer.urlQuestionnaire'), reservationEntity._id)
      const data: any = {
        employeeName: employeeInfo?.lastName + employeeInfo?.firstName,
        reservationDate: Helper.getSystemTime(reservationEntity.reservationDate).format(
          datetime.YEAR_MONTH_DATE_HOUR_JP
        ),
        reservationId: reservationEntity._id,
        restaurantName: restaurantInfo.name,
        numberOfVisitors: reservationEntity.numberOfVisitors,
        purpose: reservationEntity.purpose,
        usageAmount: payload.usageAmount,
        url: url
      }
      const restaurantSendQuestionnaire = new QuestionnaireMailer(employeeInfo.email, data)
      await restaurantSendQuestionnaire.sendMail()
    } catch (error) {
      throw error
    }
  }

  protected async prepareEmailData(payload: any, reservationEntity: any) {
    const { restaurantId, employeeName } = payload
    // Get restaurant info, Get employee info, Get menu info
    const [restaurantInfo, employeeInfo, courseInfo] = await Promise.all([
      this.restaurantService.getById(restaurantId),
      this.employeeService.getById(employeeName),
      this.courseRepo.first({ _id: reservationEntity?.menu })
    ])

    const url: string = util.format(Config.get('mailer.reservationDetail'), reservationEntity._id)
    const data: any = {
      restaurantEmail: restaurantInfo.email,
      restaurantName: restaurantInfo.name,
      url: url,
      reservationId: reservationEntity?._id,
      employeeEmail: employeeInfo?.email,
      employeeName: employeeInfo?.lastName + employeeInfo?.firstName,
      employeePhone: ConvertUtil.convertToString(employeeInfo?.phone),
      visitingDate: ConvertUtil.convertToDateTime(
        Helper.convertUTCZeroToJP(reservationEntity.visitingDate),
        Config.get('constant.datetime.YEAR_MONTH_DATE_JP')
      ),
      visitingTime: reservationEntity.visitingTime,
      numberOfVisitors: reservationEntity.numberOfVisitors,
      purpose: PURPOSE_TEXT[reservationEntity.purpose],
      paymentMethod: PAYMENT_METHOD_TEXT[reservationEntity.paymentMethod],
      courseName: _get(courseInfo, 'courseName', ''),
      bookingPrice: _get(reservationEntity, 'bookingInfo.bookingPrice', '')
    }
    return data
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listUsageAnalysis(filter: any, paging: object) {
    Loggers.consoleLog('listUsageAnalysis', filter)
    let { beginCreatedAt, endCreatedAt, order, orderBy } = filter
    const condition: object = {}
    const sort: object = {}

    try {
      const pageObj = this.companyRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      // Date condition
      const startOfMonth = !_isEmpty(beginCreatedAt)
        ? Helper.getSystemTime(beginCreatedAt)
        : Helper.getTimeJPToUTC(Helper.getSystemTime().startOf('month'))
      const endOfMonth = !_isEmpty(endCreatedAt)
        ? Helper.getSystemTime(endCreatedAt)
        : Helper.getTimeJPToUTC(Helper.getSystemTime().endOf('month'))

      const conditionReservation = {
        orderStatus: RESERVATION_STATUS_JSON.Arrived,
        visitingDate: { $gte: new Date(startOfMonth.format()), $lte: new Date(endOfMonth.format()) }
      }

      const arrTotal = await this.reservationRepo.aggregate([
        { $match: conditionReservation },
        {
          $group: {
            _id: '$companyId',
            sum_usage_amount: { $sum: '$usageAmount' },
            sum_numberOfVisitors: { $sum: '$numberOfVisitors' }
          }
        }
      ])

      const listCompany = await this.companyRepo.paginate(condition, pageObj, sort)

      // Get relationship
      for (let index = 0; index < listCompany.data.length; index++) {
        listCompany.data[index] = await this.mergeTotalData(listCompany.data[index], arrTotal)
      }
      return listCompany
    } catch (error) {
      Loggers.consoleError('listUsageAnalysis', error)
      throw new ReservationException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listUsageAnalysisByCompany(filter: any, paging: object, getRelation?: Object, getFields?: Object) {
    Loggers.consoleLog('listUsageAnalysisByCompany', filter)
    let { beginCreatedAt, endCreatedAt, order, orderBy, companyId, role } = filter
    const condition: object = {}
    const sort: object = {}

    try {
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      // Date condition
      const startOfMonth = !_isEmpty(beginCreatedAt)
        ? Helper.getSystemTime(beginCreatedAt)
        : Helper.getSystemTime().startOf('month')
      const endOfMonth = !_isEmpty(endCreatedAt)
        ? Helper.getSystemTime(endCreatedAt)
        : Helper.getSystemTime().endOf('month')
      const conditionReservation = {
        companyId: new mongoose.Types.ObjectId(companyId),
        orderStatus: RESERVATION_STATUS_JSON.Arrived,
        visitingDate: { $gte: new Date(startOfMonth.format()), $lte: new Date(endOfMonth.format()) }
      }
      _merge(condition, conditionReservation)
      const arrTotal = await this.reservationRepo.aggregate([
        { $match: conditionReservation },
        {
          $group: {
            _id: 'null',
            sum_usage_amount: { $sum: '$usageAmount' }
          }
        }
      ])

      const numberOfEmployees = await this.reservationRepo.distinct('employeeName', conditionReservation)
      if (!_isEmpty(arrTotal)) {
        Object.assign(arrTotal[0], { sum_numberOfVisitors: numberOfEmployees.length })
      } else {
        Object.assign(arrTotal, [{ sum_usage_amount: 0, sum_numberOfVisitors: 0 }])
      }

      const listReservation = await this.reservationRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listReservation.data, getRelation, getFields, role)
        for (let index = 0; index < listReservation.data.length; index++) {
          listReservation.data[index] = await this.mergeRelatedInfo(listReservation.data[index], relationData)
        }
      }
      listReservation.other = arrTotal[0]
      return listReservation
    } catch (error) {
      Loggers.consoleError('listUsageAnalysisByCompany', error)
      throw new ReservationException()
    }
  }

  public async mergeTotalData(companyObject: any, totalData: any) {
    companyObject = companyObject.toJSON()

    // Find Company
    let companyTotalData: any = _find(totalData, { _id: companyObject._id })
    if (!_isEmpty(companyTotalData)) {
      _merge(companyObject, {
        sum_usage_amount: companyTotalData.sum_usage_amount,
        sum_numberOfVisitors: companyTotalData.sum_numberOfVisitors
      })
    } else {
      _merge(companyObject, { sum_usage_amount: 0, sum_numberOfVisitors: 0 })
    }
    return companyObject
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param paginationnpm run lint:fix
   *
   * @returns
   */
  public async listUsageInfoByEmployeeId(filter: any, paging: object, getRelation?: Object, getFields?: Object) {
    Loggers.consoleLog('Reservation >>> listUsageInfoByEmployeeId', filter)
    const { employeeId, orderStatus, role } = filter
    const sort = { updatedAt: -1 }

    try {
      const pageObj = this.reservationRepo.makePagingPayload(paging)
      const condition = {
        employeeName: employeeId,
        orderStatus: { $regex: orderStatus, $options: 'i' }
      }

      const listReservation = await this.reservationRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listReservation.data, getRelation, getFields, role)
        for (let index = 0; index < listReservation.data.length; index++) {
          listReservation.data[index] = await this.mergeRelatedInfo(listReservation.data[index], relationData)
        }
      }

      return listReservation
    } catch (error) {
      Loggers.consoleError('Reservation >>> listUsageInfoByEmployeeId', error)
      throw new ReservationException()
    }
  }

  /**
   * Get reservation details with employee id
   * @param conditions
   * @returns
   */
  public async getReservationDetailsWithEmployeeId(filter: any, getRelation?: Object, getFields?: Object) {
    Loggers.consoleLog('Reservation >>> getReservationDetailsWithEmployeeId', filter)
    const { employeeId, id, role } = filter

    try {
      const condition = {
        employeeName: employeeId,
        _id: id
      }

      let reservationDetails = await this.reservationRepo.first(condition)

      // Get relationship
      if (!_isEmpty(reservationDetails) && !_isEmpty(getRelation)) {
        const relationData = await this.getRelation(reservationDetails, getRelation, getFields, role)
        reservationDetails = await this.mergeRelatedInfo(reservationDetails, relationData)
      }

      return reservationDetails
    } catch (error) {
      Loggers.consoleError('Reservation >>> getReservationDetailsWithEmployeeId', error)
      throw new ReservationException()
    }
  }

  /**
   * latestReservation
   * @param filters
   * @param paging
   * @param getRelation
   * @returns
   */
  public async latestReservation(filters: any, paging: object, getRelation: Object, getFields?: Object) {
    try {
      Loggers.consoleLog('latestReservation', filters)
      filters.order = 'ascend'
      filters.orderBy = 'visitingDate'
      const whereOption: object = {
        visitingDate: { $gte: Helper.getSystemTime(filters.date) },
        visitingTime: { $gte: filters.time },
        orderStatus: RESERVATION_STATUS_JSON.Reserved
      }
      const whereOrOption: object = {
        visitingDate: { $gte: Helper.getSystemTime(filters.date).add(1, 'days') },
        orderStatus: RESERVATION_STATUS_JSON.Reserved
      }
      filters['whereOrOption'] = [whereOrOption, whereOption]

      const rows = await this.listReservations(filters, paging, getRelation, getFields)
      let result: object[] = []
      if (rows.data.length > 0) {
        result = rows.data.sort((a, b) => {
          const valHead = Helper.getSystemTime(
            moment(_get(a, 'visitingDate'), datetime.YEAR_MONTH_DATE_HOUR)
              .add(moment.duration(_get(a, 'visitingTime')).asHours(), 'hours')
              .format(datetime.YEAR_MONTH_DATE_HOUR),
            datetime.YEAR_MONTH_DATE_HOUR
          ).unix()
          const valTail = Helper.getSystemTime(
            moment(_get(b, 'visitingDate'), datetime.YEAR_MONTH_DATE_HOUR)
              .add(moment.duration(_get(b, 'visitingTime')).asHours(), 'hours')
              .format(datetime.YEAR_MONTH_DATE_HOUR),
            datetime.YEAR_MONTH_DATE_HOUR
          ).unix()
          return valHead - valTail
        })
      }
      return result
    } catch (error) {
      Loggers.consoleError('latestReservation', error)
      throw new ReservationException()
    }
  }
}
