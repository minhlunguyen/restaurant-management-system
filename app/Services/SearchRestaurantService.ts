import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _forEach from 'lodash/forEach'
import _map from 'lodash/map'
import _isEmpty from 'lodash/isEmpty'
import _isNil from 'lodash/isNil'
import _find from 'lodash/find'
import _size from 'lodash/size'
import _keys from 'lodash/keys'
import _filter from 'lodash/filter'
import _has from 'lodash/has'
import _isArray from 'lodash/isArray'
import _clone from 'lodash/clone'
import _ceil from 'lodash/ceil'
import _slice from 'lodash/slice'
import _merge from 'lodash/merge'
import _toString from 'lodash/toString'
import _set from 'lodash/set'
import _remove from 'lodash/remove'
import RestaurantException from 'App/Exceptions/RestaurantException'
import Loggers from 'App/Lib/Utils/Loggers'
import { DISPLAY_DAY_OF_WEEK } from 'Config/constant'
import mongoose from 'mongoose'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import FavouriteService from 'App/Services/FavouriteService'
import RestaurantService from 'App/Services/RestaurantService'
import CommonService from 'App/Services/CommonService'
import OpenHoursRepo from 'App/Repositories/OpenHoursRepo'
import RestaurantClosingDayRepo from 'App/Repositories/RestaurantClosingDayRepo'
import BookingTimeService from 'App/Services/BookingTimeService'
import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
import moment from 'moment'

@inject([
  'App/Repositories/ReservationRepo',
  'App/Repositories/VacantSeatRepo',
  'App/Services/FavouriteService',
  'App/Repositories/RestaurantRepo',
  'App/Repositories/OpenHoursRepo',
  'App/Repositories/RestaurantClosingDayRepo',
  'App/Services/BookingTimeService',
  'App/Services/CommonService'
])
export default class SearchRestaurantService {
  constructor(
    protected reservationRepo: ReservationRepo,
    protected vacantSeatRepo: VacantSeatRepo,
    protected favouriteService: FavouriteService,
    protected restaurantRepo: RestaurantRepo,
    protected openHoursRepo: OpenHoursRepo,
    protected restaurantClosingDayRepo: RestaurantClosingDayRepo,
    protected bookingTimeService: BookingTimeService,
    protected restaurantService: RestaurantService,
    protected commonService: CommonService
  ) {
    this.reservationRepo = reservationRepo
    this.vacantSeatRepo = vacantSeatRepo
    this.favouriteService = favouriteService
    this.restaurantRepo = restaurantRepo
    this.openHoursRepo = openHoursRepo
    this.restaurantClosingDayRepo = restaurantClosingDayRepo
    this.bookingTimeService = bookingTimeService
    this.commonService = commonService
  }
  /**
   * Find all data with conditions, run data, pagination and relationship
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listsRestaurant(filter: any, paging: object) {
    Loggers.consoleLog('listRestaurants', filter)
    let { order, orderBy, employeeId, area, dateClient = Helper.getSystemTime().format('YYYY-MM-DD') } = filter
    const condition: object = {}
    const conditionArea: object = {}

    const sort: object = {}

    try {
      /**
       * Get only restaurant has bee open hours setting
       */
      const openHoursOfRestaurant: Array<object> = await this.openHoursRepo.find({})
      condition['_id'] = { $in: _map(openHoursOfRestaurant, 'restaurantId') }
      // Finished

      const pageObj = this.restaurantRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        _forEach(orderBy, (value) => {
          sort[value] = orderFormat
        })
      }

      // area condition
      if (!_isEmpty(area)) {
        conditionArea['$or'] = [{ area: { $in: area[0] ? area[0].split(',') : area } }]
      }
      if (!_isEmpty(conditionArea)) {
        condition['$and'] = []
        condition['$and'].push(conditionArea)
      }
      _merge(condition, { isActivated: true })
      const restaurantList: object = await this.restaurantRepo.paginate(condition, pageObj, sort)
      const date = moment(dateClient).format(Config.get('constant.datetime.YEAR_MONTH_DATE_DASH'))
      let dataInList = _get(restaurantList, 'data')

      if (!_isEmpty(dataInList)) {
        // Find all favourite with related restaurants
        const arrayRestaurantIds: any = _map(dataInList, '_id')
        const listFavourite: any = await this.favouriteService.listFavouritesByRestaurantIds(
          arrayRestaurantIds,
          employeeId
        )

        // Get relationship
        const relationData = await this.commonService.getRelation(dataInList, {
          closingDays: true,
          openHours: true
        })
        dataInList = await this.commonService.mergeRelatedInfo(dataInList, relationData)
        // End

        /**
         * Merge recommend date
         */
        const rangeDate: Array<string> = Helper.listDayInWeek(date)
        const payloadRecommend: object = {
          restaurantId: _map(dataInList, '_id'),
          date: rangeDate,
          dateUTC: Helper.subtractRangeDateForUTC(rangeDate)
        }
        const listRecommendDate: object = await this.recommendDate(payloadRecommend)

        for (let i = 0; i < Object.keys(dataInList).length; i++) {
          const restaurantEntity: object = dataInList[i]
          const findRelatedFavourite: any = _find(listFavourite, {
            restaurantId: new mongoose.Types.ObjectId(_get(restaurantEntity, '_id'))
          })

          dataInList[i] = {
            ...restaurantEntity,
            recommendDate: _get(listRecommendDate, _toString(_get(restaurantEntity, '_id'))),
            favourite: findRelatedFavourite ? findRelatedFavourite : null
          }
        }
        // End
      }
      _set(restaurantList, 'data', dataInList)
      return restaurantList
    } catch (error) {
      Loggers.consoleError('listRestaurants', error)
      throw new RestaurantException()
    }
  }

  /**
   * Find all data with conditions, run data, pagination and relationship
   * @param conditions
   * @param pagination
   * @returns
   */
  public async filterRestaurants(filters: any) {
    Loggers.consoleLog('filterRestaurants >>> ', filters)
    try {
      let { purpose, area, date, dateUTC, time, numberOfPeople, employeeId } = filters
      if (_isNil(date) || _isEmpty(date)) {
        date = Helper.getSystemTime().format('YYYY-MM-DD')
      }
      //
      // Set default pagination
      const pageObj: any = this.reservationRepo.makePagingPayload(filters)
      let { page, limit } = pageObj
      let pageCustom = _clone(page)
      pageCustom = (pageCustom ? pageCustom - 1 : 0) * limit
      let returnData: any = {
        data: [],
        paginate: {
          total: 0,
          page: page ? page : 1,
          limit: limit,
          lastPage: _ceil(0 / limit)
        }
      }

      // Generate condition for search
      const conditionPurpose: any = this.conditionParseConditionArray(purpose, 'purpose')
      const conditionArea: any = this.conditionParseConditionArray(area, 'area')

      /**
       * Step 1: Find all restaurants with conditions
       */
      // Get Closing day for compare
      let dayOfWeekTypeMapsDefine: any = {
        Sun: { day: 'sunday', startTime: 'sundayStartTime', endTime: 'sundayEndTime' },
        Mon: { day: 'monday', startTime: 'mondayStartTime', endTime: 'mondayEndTime' },
        Tue: { day: 'tuesday', startTime: 'tuesdayStartTime', endTime: 'tuesdayEndTime' },
        Wed: { day: 'wednesday', startTime: 'wednesdayStartTime', endTime: 'wednesdayEndTime' },
        Thu: { day: 'thursday', startTime: 'thursdayStartTime', endTime: 'thursdayEndTime' },
        Fri: { day: 'friday', startTime: 'fridayStartTime', endTime: 'fridayEndTime' },
        Sat: { day: 'saturday', startTime: 'saturdayStartTime', endTime: 'saturdayEndTime' }
      }
      // Map day of week like as data fields
      const dayOfWeekTypeMaps: JSON = this.mapDayOfWeekAsFields(dayOfWeekTypeMapsDefine, date)

      // Get Open hours for compare
      // Get all restaurant id from open hours data
      let restaurantIdOpenHours: Array<string> = await this.getAllRestaurantIdFromOpenHours(dayOfWeekTypeMaps)

      // Make condition
      // get only restaurant id available
      const conditionAvailableRestaurantId: object = {}
      _set(conditionAvailableRestaurantId, '_id', {
        $in: _map(restaurantIdOpenHours, function (value) {
          return new mongoose.Types.ObjectId(value)
        })
      })

      // Build condition query for search restaurants
      let conditionForRestaurants: any = [conditionPurpose, conditionArea, conditionAvailableRestaurantId]
      conditionForRestaurants.push({ $and: [{ isActivated: true }] })
      conditionForRestaurants = _filter(conditionForRestaurants, _size)
      let allRestaurants: any = await this.restaurantRepo.find(
        { $and: conditionForRestaurants },
        undefined,
        {},
        { evaluationPoint: -1 }
      )

      // Not found restaurants
      if (_isEmpty(allRestaurants)) {
        return returnData
      }

      /**
       * Step 2: Find booking time has been required with each restaurant
       */
      // Find recommend date for all restaurant
      const payloadRecommend: object = {
        restaurantId: _map(allRestaurants, '_id'),
        date: [date],
        dateUTC: [dateUTC],
        time: time
      }
      const findBookingTimeAvailable: object = await this.bookingTimeService.getBookingTimeAvailable(payloadRecommend)
      // Remove restaurant that have no booking time
      allRestaurants = this.removeRestaurantNotRequirement(
        allRestaurants,
        findBookingTimeAvailable,
        date,
        time,
        numberOfPeople
      )

      /**
       * Step 3: Pagination
       */
      const totalData = _size(allRestaurants)
      returnData.paginate.total = totalData
      returnData.paginate.lastPage = _ceil(totalData / limit)

      if (_isEmpty(allRestaurants)) {
        return returnData
      } else {
        allRestaurants = _slice(_clone(allRestaurants), pageCustom, pageCustom + limit)
      }

      // List recommend date for booking
      // default one week
      if (!_isEmpty(allRestaurants)) {
        // Find all favourite with related restaurants
        const listFavourite: any = await this.favouriteService.listFavouritesByRestaurantIds(
          _map(allRestaurants, '_id'),
          employeeId
        )

        /**
         * Merge recommend date
         */
        const rangeDate: Array<string> = Helper.listDayInWeek(date)
        const rangeDateUTC: Array<string> = Helper.listDayInWeek(dateUTC)
        const payloadRecommend: object = {
          restaurantId: _map(allRestaurants, '_id'),
          date: rangeDate,
          dateUTC: Helper.subtractRangeDateForUTC(rangeDateUTC)
        }
        const listRecommendDate: object = await this.recommendDate(payloadRecommend)
        // End

        // Begin merge favourite & recommend date into each restaurant
        for (let i = 0; i < allRestaurants.length; i++) {
          let restaurantEntity: any = allRestaurants[i]
          restaurantEntity = Helper.parseToJson(restaurantEntity)
          const findRelatedFavourite: any = _find(listFavourite, {
            restaurantId: new mongoose.Types.ObjectId(_get(restaurantEntity, '_id'))
          })
          _merge(restaurantEntity, { favourite: findRelatedFavourite })
          _merge(restaurantEntity, { recommendDate: listRecommendDate[restaurantEntity._id] })
          allRestaurants[i] = restaurantEntity
        }
      }

      returnData.data = allRestaurants
      return returnData
    } catch (error) {
      Loggers.consoleError('filterRestaurants >>> ', error)
      throw new RestaurantException()
    }
  }

  /**
   * Remove restaurant that is not requirement in recommend date
   * @param allRestaurants
   * @param listRecommendDate
   * @param date
   * @param time
   * @param numberOfPeople
   * @returns
   */
  private removeRestaurantNotRequirement(
    allRestaurants,
    listRecommendDate,
    date: string,
    time?: string,
    numberOfPeople?: string
  ) {
    date = Helper.getSystemTime(date).format('YYYY-MM-DD')
    _remove(allRestaurants, function (item) {
      if (!_has(listRecommendDate, _get(item, '_id'))) {
        return item
      } else {
        if (!_has(listRecommendDate[_get(item, '_id')], date)) {
          return item
        } else {
          if (!_isNil(time) && !_isEmpty(time)) {
            const findTime = _find(listRecommendDate[_get(item, '_id')][date], { time: time })
            if (_isNil(findTime) || _isEmpty(findTime)) {
              return item
            } else {
              if (!_isNil(numberOfPeople)) {
                const timeMore = _get(findTime, 'more')
                let allowRemove = true
                for (const indexTime in timeMore) {
                  const entityTime = Helper.parseToJson(timeMore[indexTime])
                  if (parseInt(_get(entityTime, 'numberOfPeopleAccepted', 0)) >= parseInt(numberOfPeople)) {
                    allowRemove = false
                    break
                  }
                }
                if (allowRemove) {
                  return item
                }
              }
            }
          }
        }
      }
    })
    return allRestaurants
  }

  /**
   * Find recommend date has not booked yet.
   * @param allRestaurants
   * @param rangeDate
   * @param filters
   * @returns
   */
  public async recommendDate(payload: object) {
    Loggers.consoleLog('======= Parameters for recommend date >>> ', payload)

    let restaurantId = _get(payload, 'restaurantId')
    if (!_isArray(restaurantId)) restaurantId = [restaurantId]
    const date = _get(payload, 'date')
    const dateUTC = _get(payload, 'dateUTC', date)
    const parseDate: Array<string> = []
    const parseDateUTC: Array<string> = []
    for (const indexDate in date) {
      parseDate.push(Helper.getSystemTime(_keys(date[indexDate])[0], 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD'))
      parseDateUTC.push(Helper.getSystemTime(_keys(dateUTC[indexDate])[0], 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD'))
    }
    _set(payload, 'date', parseDate)
    _set(payload, 'dateUTC', parseDateUTC)
    const findBookingTimeAvailable: object = await this.bookingTimeService.getBookingTimeAvailable(payload)
    return this.parseBookingTimeToRecommendDate(findBookingTimeAvailable, restaurantId, parseDate)
  }

  /**
   * Begin parse to recommend date from booking time
   * @param findBookingTimeAvailable
   * @param arrayRestaurantId
   * @param parseDate
   * @returns
   */
  private parseBookingTimeToRecommendDate(
    findBookingTimeAvailable: object,
    arrayRestaurantId: Array<string>,
    parseDate: Array<string>
  ) {
    const groupRestaurantRecommendDate: object = {}

    for (const indexRestaurant in arrayRestaurantId) {
      const restaurantIdAsKey = arrayRestaurantId[indexRestaurant]
      if (!_has(groupRestaurantRecommendDate, restaurantIdAsKey)) {
        groupRestaurantRecommendDate[restaurantIdAsKey] = []
      }

      for (const indexDate in parseDate) {
        const dateAsKey = parseDate[indexDate]
        const convert = Helper.getSystemTime(dateAsKey).format('e')
        const dayOfWeek: string = DISPLAY_DAY_OF_WEEK[convert]
        const fullDate: string = Helper.getSystemTime(dateAsKey).format('YYYY-MM-DD 00:00:00')
        const itemTime: object = {}
        itemTime[fullDate] = {
          day: dayOfWeek,
          available: false
        }

        if (Helper.getSystemTime(dateAsKey).diff(Helper.getSystemTime(), 'days') < 0) {
          _set(itemTime[fullDate], 'available', false)
        } else {
          if (!_isEmpty(findBookingTimeAvailable[restaurantIdAsKey][dateAsKey])) {
            _set(itemTime[fullDate], 'available', true)
          }
        }

        groupRestaurantRecommendDate[restaurantIdAsKey].push(itemTime)
      }
    }
    return groupRestaurantRecommendDate
  }

  private conditionParseConditionArray(data, key) {
    const arrCondition = data[0] ? data[0].split(',') : data
    let condition: any = {}
    if (!_isEmpty(arrCondition)) {
      condition['$or'] = []
      _forEach(arrCondition, function (value) {
        const item: any = {}
        item[key] = value
        condition['$or'].push(item)
      })
    }
    return condition
  }

  /**
   * Get all restaurant id from open hours data
   * @param time
   * @param dayOfWeekTypeMaps
   * @returns array
   */
  private async getAllRestaurantIdFromOpenHours(dayOfWeekTypeMaps: JSON) {
    let restaurantIdOpenHours: Array<string> = []
    let openHoursConditions: any = {}
    openHoursConditions['$and'] = []
    if (!_isEmpty(dayOfWeekTypeMaps)) {
      _forEach(dayOfWeekTypeMaps, function (value) {
        const queryDay: any = {}
        _set(queryDay, _get(value, 'day'), true)
        openHoursConditions['$and'].push({
          $and: [queryDay]
        })
      })
    }
    const openHoursOfRestaurant: any = await this.openHoursRepo.find(openHoursConditions)
    restaurantIdOpenHours = _map(_map(openHoursOfRestaurant, 'restaurantId'), function (value) {
      return _toString(value)
    })
    return restaurantIdOpenHours
  }

  /**
   * Map day of week like as data fields
   * @param dayOfWeekTypeMapsDefine
   * @param date
   * @returns
   */
  private mapDayOfWeekAsFields(dayOfWeekTypeMapsDefine: JSON, date?: string) {
    let dayOfWeekTypeMaps: JSON = _clone(dayOfWeekTypeMapsDefine)
    if (!_isNil(date) && !_isEmpty(date)) {
      const convert = Helper.getSystemTime(date).format('e')
      const dayOfWeek: any = DISPLAY_DAY_OF_WEEK[convert]
      if (_has(dayOfWeekTypeMapsDefine, dayOfWeek)) {
        dayOfWeekTypeMaps = Helper.parseToJson({})
        _set(dayOfWeekTypeMaps, dayOfWeek, dayOfWeekTypeMapsDefine[dayOfWeek])
      }
    }
    return dayOfWeekTypeMaps
  }
}
