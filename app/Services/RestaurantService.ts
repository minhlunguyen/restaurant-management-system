import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _omitBy from 'lodash/omitBy'
import _omit from 'lodash/omit'
import _merge from 'lodash/merge'
import _isNil from 'lodash/isNil'
import _split from 'lodash/split'
import _includes from 'lodash/includes'
import _union from 'lodash/union'
import _first from 'lodash/first'
import ErrorCode from 'App/Exceptions/ErrorCode'
import RestaurantException from 'App/Exceptions/RestaurantException'
import UserService from 'App/Services/UserService'
import CommonMenuRepo from 'App/Repositories/CommonMenuRepo'
import CourseRepo from 'App/Repositories/CourseRepo'
import DrinkMenuRepo from 'App/Repositories/DrinkMenuRepo'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import EmployeeRepo from 'App/Repositories/EmployeeRepo'
import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import FavouriteRepo from 'App/Repositories/FavouriteRepo'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import RestaurantClosingDayRepo from 'App/Repositories/ReservationRepo'
import SearchRestaurantService from 'App/Services/SearchRestaurantService'
import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
import Loggers from 'App/Lib/Utils/Loggers'
import { ROLE_USER, SEAT_TYPE, PAYMENT_METHOD, PURPOSE, RESERVATION_STATUS_JSON } from 'Config/constant'
import PermissionException from 'App/Exceptions/PermissionException'
import mongoose from 'mongoose'
import EmployeeException from 'App/Exceptions/EmployeeException'
import CourseException from 'App/Exceptions/CourseException'
import ReservationException from 'App/Exceptions/ReservationException'
import Auth0Management from 'App/Lib/Common/Auth0Management'
import OpenHoursService from 'App/Services/OpenHoursService'
import OpenHoursRepo from 'App/Repositories/OpenHoursRepo'
import CommonService from 'App/Services/CommonService'
import moment from 'moment'

@inject([
  'App/Repositories/RestaurantRepo',
  'App/Services/UserService',
  'App/Repositories/CommonMenuRepo',
  'App/Repositories/CourseRepo',
  'App/Repositories/DrinkMenuRepo',
  'App/Repositories/CompanyRepo',
  'App/Repositories/EmployeeRepo',
  'App/Repositories/VacantSeatRepo',
  'App/Repositories/FavouriteRepo',
  'App/Repositories/ReservationRepo',
  'App/Repositories/RestaurantClosingDayRepo',
  'App/Lib/Common/Auth0Management',
  'App/Services/SearchRestaurantService',
  'App/Services/OpenHoursService',
  'App/Repositories/OpenHoursRepo',
  'App/Services/CommonService'
])
export default class RestaurantService {
  constructor(
    protected restaurantRepo: RestaurantRepo,
    protected userService: UserService,
    protected commonMenuRepo: CommonMenuRepo,
    protected courseRepo: CourseRepo,
    protected drinkMenuRepo: DrinkMenuRepo,
    protected companyRepo: CompanyRepo,
    protected employeeRepo: EmployeeRepo,
    protected vacantSeatRepo: VacantSeatRepo,
    protected favouriteRepo: FavouriteRepo,
    protected reservationRepo: ReservationRepo,
    protected restaurantClosingDayRepo: RestaurantClosingDayRepo,
    protected auth0Management: Auth0Management,
    protected searchRestaurantService: SearchRestaurantService,
    protected openHoursService: OpenHoursService,
    protected openHoursRepo: OpenHoursRepo,
    protected commonService: CommonService
  ) {
    this.restaurantRepo = restaurantRepo
    this.userService = userService
    this.commonMenuRepo = commonMenuRepo
    this.courseRepo = courseRepo
    this.drinkMenuRepo = drinkMenuRepo
    this.companyRepo = companyRepo
    this.employeeRepo = employeeRepo
    this.vacantSeatRepo = vacantSeatRepo
    this.favouriteRepo = favouriteRepo
    this.reservationRepo = reservationRepo
    this.restaurantClosingDayRepo = restaurantClosingDayRepo
    this.auth0Management = auth0Management
    this.searchRestaurantService = searchRestaurantService
    this.openHoursService = openHoursService
    this.openHoursRepo = openHoursRepo
    this.commonService = commonService
  }

  /**
   * Create new user
   * @param payload
   * @returns
   */
  public async createRestaurant(payload) {
    try {
      Loggers.consoleLog('create restaurant', payload)
      // Check unique email/restaurant
      const { email } = payload
      const getByEmail = await this.getByEmail(email)
      if (!_isEmpty(getByEmail)) {
        throw new RestaurantException(ErrorCode.RESTAURANT_EXIST.msg, ErrorCode.RESTAURANT_EXIST.code)
      }

      Loggers.consoleLog('create user restaurant', payload)
      await this.userService.createUser(
        {
          email: payload.email,
          password: Helper.generalPassword(4, 2, 2, 1),
          role: Config.get('constant.ROLE_USER.RESTAURANT')
        },
        { restaurantName: payload.name }
      )
      _merge(payload, { isActivated: false })

      const row = await this.restaurantRepo.insert(payload)
      return row
    } catch (error) {
      Loggers.consoleError('create restaurant error', error)
      throw new RestaurantException(
        error.message || ErrorCode.RESTAURANT_ADD.msg,
        error.code || ErrorCode.RESTAURANT_ADD.code
      )
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('Restaurant >> getById', id)
      const entity = await this.restaurantRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new RestaurantException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Restaurant >> getById', error)
      throw error
    }
  }

  /**
   * Get by ID
   * @param id
   * @param getRelation
   * @returns
   */
  public async getByIdWithDeleted(id, getRelation?: Object) {
    try {
      Loggers.consoleLog('Restaurant >> getByIdWithDeleted', id)
      let entity = await this.restaurantRepo.findByIdWithDeleted(id)
      if (_isEmpty(entity)) {
        throw new RestaurantException()
      }
      if (!_isEmpty(getRelation)) {
        const relationData = await this.commonService.getRelation(entity, getRelation)
        entity = await this.commonService.mergeRelatedInfo(entity, relationData)
        entity = _first(entity)
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Restaurant >> getByIdWithDeleted', error)
      throw error
    }
  }

  /**
   * Get one by email
   * @param email
   * @returns
   */
  public async getByEmail(email) {
    try {
      Loggers.consoleLog('Restaurant >> getByEmail', email)
      let entity: any = await this.restaurantRepo.first({ email: email })

      return entity
    } catch (error) {
      Loggers.consoleError('Restaurant >> getByEmail', error)
      throw new RestaurantException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listRestaurants(filter: any, paging: object) {
    Loggers.consoleLog('listRestaurants', filter)
    let { keyword, order, orderBy, beginCreatedAt, endCreatedAt } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const conditionDate: object = {}
    const sort: object = {}

    try {
      const pageObj = this.restaurantRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.restaurantRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }, { email: keywordRegex }]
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
      return await this.restaurantRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listRestaurants', error)
      throw new RestaurantException()
    }
  }

  /**
   * Update Restaurant profile
   * @param payload
   * @returns
   */
  public async updateRestaurant(payload) {
    try {
      Loggers.consoleLog('updateRestaurant', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { role, id, name } = payload

      let entity = await this.getById(id)

      if (ROLE_USER.RESTAURANT === role) {
        payload.checkPoint = entity.checkPoint || []
        payload.pickupComment = entity.pickupComment || ''
        payload.evaluationPoint = entity.evaluationPoint || null
      }
      let flagOpenHours: boolean = false

      const openHoursInfo = await this.openHoursRepo.first({ restaurantId: id })
      if (!_isEmpty(openHoursInfo)) {
        flagOpenHours = Helper.checkRestaurantOpenHoursIsActivated(openHoursInfo)
      }
      payload.isActivated = Helper.checkRestaurantIsActivated(payload) && flagOpenHours ? true : false //auto Activated when update
      await this.restaurantRepo.update(entity, payload)
      if (name) {
        await this.auth0Management.updateUserAuth0(entity.email, name)
      }
      /**
       * Get open hours
       */
      entity = Helper.isJsonString(entity) ? entity : entity.toJSON()
      const openHours = await this.getOpenHours({ restaurantId: entity._id })
      _merge(entity, { openHours: openHours })

      return entity
    } catch (error) {
      Loggers.consoleError('updateRestaurant', error)
      if (error instanceof PermissionException) {
        throw error
      }
      throw new RestaurantException(ErrorCode.RESTAURANT_EDIT.msg, ErrorCode.RESTAURANT_EDIT.code)
    }
  }

  /**
   * Delete Restaurant profile
   * @param payload
   * @returns
   */
  public async deleteRestaurant(payload) {
    try {
      Loggers.consoleLog('deleteRestaurant', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.restaurantRepo.softDelete({ _id: id })
      await this.userService.deleteUser(entity)

      // Begin remove all relationship with this restaurant
      await this.commonMenuRepo.softDelete({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.vacantSeatRepo.remove({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.drinkMenuRepo.softDelete({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.courseRepo.softDelete({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.favouriteRepo.remove({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.reservationRepo.remove({ restaurantId: new mongoose.Types.ObjectId(id) })
      // Remove open hours
      await this.openHoursService.deleteOpenHoursByRestaurantId({ restaurantId: new mongoose.Types.ObjectId(id) })
      await this.restaurantClosingDayRepo.remove({ restaurantId: new mongoose.Types.ObjectId(id) })

      return entity
    } catch (error) {
      Loggers.consoleError('deleteRestaurant', error)
      if (error instanceof RestaurantException) {
        throw error
      }
      throw new RestaurantException(ErrorCode.RESTAURANT_EDIT.msg, ErrorCode.RESTAURANT_EDIT.code)
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listMenu(filter: any) {
    Loggers.consoleLog('listMenu', filter)
    let { restaurantId } = filter
    const condition: object = {}
    const sort = { createdAt: -1 }
    try {
      const entity = await this.getById(restaurantId)
      if (_isEmpty(entity)) {
        throw new RestaurantException()
      }

      _merge(condition, { restaurantId: restaurantId })

      const arrCommon = await this.commonMenuRepo.find(condition, undefined, null, sort)
      const arrCourse = await this.courseRepo.find(condition, undefined, null, sort)
      const arrDrink = await this.drinkMenuRepo.find(condition, undefined, null, sort)

      let dataInsert = { commonList: arrCommon, courseList: arrCourse, drinkList: arrDrink }
      let employee = {
        ...entity._doc,
        ...dataInsert
      }

      return employee
    } catch (error) {
      Loggers.consoleError('listMenu', error)
      throw new RestaurantException()
    }
  }
  /**
   * Check Restaurant Reservation Step 2
   * @param id
   * @returns
   */
  public async checkRestaurantReservation(payload, getRelation?: Object) {
    try {
      Loggers.consoleLog('Restaurant >> checkRestaurantReservation', payload)
      let entityRestaurant = await this.restaurantRepo.findById(payload.restaurantId)
      let entityUser = await this.employeeRepo.findById(payload.employeeId.toString())
      const { role, seatId } = payload
      let vacantSeatInfo = {}
      if (seatId) {
        vacantSeatInfo = await this.vacantSeatRepo.first({ _id: seatId }, ['seatName', 'designatedCourse'])
      }

      if (_isEmpty(entityRestaurant)) {
        throw new RestaurantException()
      }
      if (_isEmpty(entityUser)) {
        throw new EmployeeException()
      }
      const resultCondition = await this.checkRestaurantConditionReservation(payload)

      if (!resultCondition) {
        throw new ReservationException(ErrorCode.RESERVATION_ADD.msg, ErrorCode.RESERVATION_ADD.code)
      }
      if (!_isEmpty(getRelation)) {
        const relationData = await this.commonService.getRelation(entityUser, getRelation, null, role)
        entityUser = await this.commonService.mergeRelatedInfo(entityUser, relationData)
        entityUser = _first(entityUser)
      }

      let entityMerged = {
        ...entityRestaurant._doc,
        ...{
          employeeInfo: {
            employeeName: Helper.getFullNameCustomer(entityUser),
            employeeEmail: entityUser.email,
            employeePhone: entityUser.phone,
            companyName: entityUser.companyInfo.companyName
          },
          companyInfo: {
            tabPaymentMethod: entityUser.companyInfo.tabPaymentMethod
          },
          vacantSeatInfo: vacantSeatInfo
        }
      }
      if (payload.courseId) {
        const entityCourse = await this.courseRepo.find({ _id: payload.courseId }, undefined, null)
        if (_isEmpty(entityCourse)) {
          throw new CourseException()
        }
        entityMerged = {
          ...entityMerged,
          ...{
            courseInfo: entityCourse[0]
          }
        }
      }
      return entityMerged
    } catch (error) {
      Loggers.consoleError('Restaurant >> checkRestaurantReservation', error)
      throw error
    }
  }
  /**
   * Check Restaurant Condition Reservation
   * @param id
   * @returns
   */
  public async checkRestaurantConditionReservation(payload) {
    try {
      Loggers.consoleLog('Restaurant >> checkRestaurantConditionReservation', payload)
      //Check date
      if (
        Helper.getSystemTime(
          moment(payload.visitingDate, 'YYYY/MM/DD HH:mm')
            .add(moment.duration(payload.visitingTime).asHours(), 'hours')
            .format('YYYY/MM/DD HH:mm'),
          'YYYY/MM/DD HH:mm'
        ).isBefore(Helper.getSystemTime())
      ) {
        return false
      }

      //Check time
      if (!Helper.validate24Hour(payload.visitingTime)) {
        return false
      }

      //Check numberOfPeople

      //Check seatType
      if (!SEAT_TYPE.includes(payload.seatType)) {
        return false
      }
      //Check purpose
      if (payload.purpose && !Object.keys(PURPOSE).includes(payload.purpose)) {
        return false
      }
      //Check payment Method
      if (payload.paymentMethod) {
        if (!Object.keys(PAYMENT_METHOD).includes(payload.paymentMethod)) {
          return false
        }
        if (payload.purpose && payload.paymentMethod === PAYMENT_METHOD.tab && payload.purpose === PURPOSE.privacy) {
          return false
        }
        if (payload.companyId) {
          const entity = await this.companyRepo.findById(payload.companyId)
          if (!_isEmpty(entity) && !entity.tabPaymentMethod && payload.paymentMethod === PAYMENT_METHOD.tab) {
            return false
          }
        }
      }

      return true
    } catch (error) {
      Loggers.consoleError('Restaurant >> checkRestaurantConditionReservation', error)
      throw error
    }
  }

  /**
   * Get open hours of restaurantId
   * @param payload
   * @returns
   */
  public async getOpenHours(payload: any) {
    const { restaurantId } = payload
    let data: any = await this.openHoursService.getByRestaurantId({
      restaurantId: new mongoose.Types.ObjectId(restaurantId)
    })
    if (_isEmpty(data) || _isNil(data)) return {}
    data = Helper.isJsonString(data) ? JSON.parse(data) : data.toJSON()
    data = _omit(data, ['_id', 'createdAt', 'updatedAt', 'restaurantId', '__v'])
    return data
  }

  /**
   * Update Restaurant closing days
   * @param payload
   * @returns
   */
  public async updateRestaurantClosingDays(payload) {
    try {
      Loggers.consoleLog('updateRestaurantClosingDays', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { id, closingDays } = payload
      const entity = await this.restaurantClosingDayRepo.first({ restaurantId: id })

      const dbRangeDates = entity?.rangeDate
      const dbSingleDates = entity?.singleDate
      // Check closing day vs restaurant has reservation booking
      const [startClosingDay, endClosingDay] = _split(closingDays, '-')
      const startOfDay = Helper.getSystemTime(
        startClosingDay === endClosingDay ? endClosingDay : startClosingDay,
        Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
      ).startOf('day')
      const endOfDay = Helper.getSystemTime(endClosingDay, Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')).endOf(
        'day'
      )

      if (startOfDay > endOfDay) {
        throw new RestaurantException(
          ErrorCode.RESTAURANT_CLOSING_DAY_INVALID.msg,
          ErrorCode.RESTAURANT_CLOSING_DAY_INVALID.code
        )
      }

      const entityReservation = await this.reservationRepo.find({
        restaurantId: id,
        visitingDate: { $gte: startOfDay, $lte: endOfDay },
        orderStatus: RESERVATION_STATUS_JSON.Reserved
      })

      if (!_isEmpty(entityReservation)) {
        throw new RestaurantException(
          ErrorCode.RESTAURANT_HAS_RESERVATION.msg,
          ErrorCode.RESTAURANT_HAS_RESERVATION.code
        )
      }

      if (!_isEmpty(dbRangeDates)) {
        if (_includes(dbRangeDates, closingDays)) {
          throw new RestaurantException(
            ErrorCode.RESTAURANT_CLOSING_DAY_EXIST.msg,
            ErrorCode.RESTAURANT_CLOSING_DAY_EXIST.code
          )
        }
        dbRangeDates.push(closingDays)
        payload.rangeDate = dbRangeDates

        const newSingleDates = Helper.getListSingleDateFromRangeDate(startOfDay, endOfDay)
        payload.singleDate = _union(dbSingleDates, newSingleDates)
      } else {
        payload.rangeDate = closingDays
        payload.singleDate = Helper.getListSingleDateFromRangeDate(startOfDay, endOfDay)
      }

      if (!_isEmpty(entity)) {
        await this.restaurantClosingDayRepo.update(entity, payload)
        return entity
      } else {
        return await this.restaurantClosingDayRepo.insert({ ...payload, restaurantId: id })
      }
    } catch (error) {
      Loggers.consoleError('updateRestaurantClosingDays', error)
      if (error instanceof PermissionException) {
        throw error
      }
      throw new RestaurantException(
        error.message || ErrorCode.RESTAURANT_EDIT.msg,
        error.code || ErrorCode.RESTAURANT_EDIT.code
      )
    }
  }
  /**
   * Update Google map
   * @param payload
   * @returns
   */
  public async updateRestaurantGoogleMap(payload) {
    try {
      Loggers.consoleLog('updateRestaurantGoogleMap', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { lat, lng, restaurantId } = payload
      const entity = await this.getById(restaurantId)
      if (_isEmpty(entity)) {
        throw new RestaurantException()
      }
      const dataLocation = {
        lat: lat,
        lng: lng
      }
      if (!_isEmpty(entity)) {
        await this.restaurantRepo.update(entity, { googleMap: dataLocation })
        return entity
      }
    } catch (error) {
      Loggers.consoleError('updateRestaurantGoogleMap', error)
      if (_isNil(error.code)) {
        throw new RestaurantException(
          ErrorCode.RESTAURANT_UPDATE_GOOGLE_MAP.msg,
          ErrorCode.RESTAURANT_UPDATE_GOOGLE_MAP.code
        )
      }
      throw error
    }
  }
  /**
   * Delete Restaurant closing days
   * @param payload
   * @returns
   */
  public async deleteRestaurantClosingDays(payload) {
    try {
      Loggers.consoleLog('deleteRestaurantClosingDays', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)
      const { id, closingDays } = payload
      const entity = await this.restaurantClosingDayRepo.first({ restaurantId: id })

      const dbRangeDates = entity?.rangeDate
      const newRangeDates = dbRangeDates.filter((element) => element !== closingDays)
      payload.rangeDate = newRangeDates

      let newSingleDates: any[] = []
      for (const rangeDate of newRangeDates) {
        const [startClosingDay, endClosingDay] = _split(rangeDate, '-')
        const startOfDay = Helper.getSystemTime(
          startClosingDay === endClosingDay ? endClosingDay : startClosingDay,
          Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
        ).startOf('day')
        const endOfDay = Helper.getSystemTime(
          endClosingDay,
          Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
        ).endOf('day')
        const arrSingleDates = Helper.getListSingleDateFromRangeDate(startOfDay, endOfDay)
        newSingleDates = _union(newSingleDates, arrSingleDates)
      }
      payload.singleDate = newSingleDates
      await this.restaurantClosingDayRepo.update(entity, payload)
      return entity
    } catch (error) {
      Loggers.consoleError('deleteRestaurantClosingDays', error)
      if (error instanceof PermissionException) {
        throw error
      }
      throw new RestaurantException(
        error.message || ErrorCode.RESTAURANT_DELETE_CLOSING_DAY.msg,
        error.code || ErrorCode.RESTAURANT_DELETE_CLOSING_DAY.code
      )
    }
  }
}
