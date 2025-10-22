import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _isNil from 'lodash/isNil'
import _isArray from 'lodash/isArray'
import _has from 'lodash/has'
import _includes from 'lodash/includes'
import _map from 'lodash/map'
import _set from 'lodash/set'
import _forEach from 'lodash/forEach'
import _find from 'lodash/find'
import _get from 'lodash/get'
import _difference from 'lodash/difference'
import _concat from 'lodash/concat'
import _uniq from 'lodash/uniq'
import _toString from 'lodash/toString'
import _findIndex from 'lodash/findIndex'
import _clone from 'lodash/clone'
import Loggers from 'App/Lib/Utils/Loggers'
import { DISPLAY_FULLDAY_OF_WEEK, RESERVATION_STATUS_JSON } from 'Config/constant'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import RestaurantClosingDayRepo from 'App/Repositories/RestaurantClosingDayRepo'
import Helper from 'App/Lib/Common/Helper'
import OpenHoursRepo from 'App/Repositories/OpenHoursRepo'
import CommonService from 'App/Services/CommonService'
import mongoose from 'mongoose'
import ReservationModel from 'App/Models/ReservationModel'

@inject([
  'App/Repositories/ReservationRepo',
  'App/Repositories/VacantSeatRepo',
  'App/Repositories/RestaurantClosingDayRepo',
  'App/Repositories/OpenHoursRepo',
  'App/Services/CommonService'
])
export default class BookingTimeService {
  constructor(
    protected reservationRepo: ReservationRepo,
    protected vacantSeatRepo: VacantSeatRepo,
    protected restaurantClosingDayRepo: RestaurantClosingDayRepo,
    protected openHoursRepo: OpenHoursRepo,
    protected commonService: CommonService
  ) {
    this.reservationRepo = reservationRepo
    this.vacantSeatRepo = vacantSeatRepo
    this.restaurantClosingDayRepo = restaurantClosingDayRepo
    this.openHoursRepo = openHoursRepo
    this.commonService = commonService
  }

  /**
   * List booking time available of restaurant with date
   * booking time has been got from vacant seat
   * @param payload
   * @returns
   */
  public async getBookingTimeAvailable(payload) {
    Loggers.consoleLog('getBookingTimeAvailable >>> getBookingTimeAvailable >>> ', payload)
    try {
      let { restaurantId, date, dateUTC, time } = payload
      let originalDate = {}
      let defaultDate = date

      if (!_isNil(dateUTC) && !_isEmpty(dateUTC)) {
        date = dateUTC
      } else {
        dateUTC = date
      }
      if (!_isArray(restaurantId)) restaurantId = [restaurantId]
      if (!_isArray(date)) date = [date]
      if (!_isArray(dateUTC)) dateUTC = [dateUTC]
      if (!_isArray(defaultDate)) defaultDate = [defaultDate]
      // Convert Date UTC => Web Date
      let indexDate = 0
      for (const itemDate of dateUTC) {
        originalDate[itemDate] = defaultDate[indexDate]
        indexDate++
      }

      let listRestaurantIdsGroupDate: object = {}
      let groupAvailableRangeTimeInVacantSeat: object = {}
      let listRestaurantIDs: Array<object> = _map(restaurantId, function (value) {
        _set(groupAvailableRangeTimeInVacantSeat, value, {})
        for (const indexDate of date) {
          _set(groupAvailableRangeTimeInVacantSeat[value], indexDate, [])
        }
        return new mongoose.Types.ObjectId(value)
      })

      /**
       * Step 1
       * Find open hours of restaurant from database
       */
      let restaurantOpenHours: Array<object> = await this.openHoursRepo.find({
        $and: [{ restaurantId: { $in: listRestaurantIDs } }]
      })
      if (_isEmpty(restaurantOpenHours)) {
        _forEach(restaurantId, function (value) {
          _set(groupAvailableRangeTimeInVacantSeat, value, {})

          for (const indexDate of date) {
            _set(groupAvailableRangeTimeInVacantSeat[value], indexDate, [])
          }
        })
      } else {
        for (const index in restaurantOpenHours) {
          // Check open hours and date
          const entity: JSON = Helper.parseToJson(restaurantOpenHours[index])
          const restaurantIdAsKey = _toString(_get(entity, 'restaurantId'))
          _set(groupAvailableRangeTimeInVacantSeat, restaurantIdAsKey, {})

          for (const indexDate of date) {
            const dateUTCForCheck = _clone(originalDate[indexDate])
            if (!this.checkIsOpenHours(dateUTCForCheck, entity, time)) {
              _set(groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey], indexDate, [])
            } else {
              if (!_has(listRestaurantIdsGroupDate, indexDate)) {
                _set(listRestaurantIdsGroupDate, indexDate, [])
              }
              listRestaurantIdsGroupDate[indexDate].push(_get(entity, 'restaurantId'))
            }
          }
        }
      }

      if (_isEmpty(listRestaurantIdsGroupDate)) {
        return groupAvailableRangeTimeInVacantSeat
      }

      /**
       * Step 2
       * Find all vacant seat of restaurant that has not booked by date
       */
      const groupTimeAndRestaurantVacantSeat: object = {}
      const restaurantVacantSeat: Array<JSON> = await this.vacantSeatRepo.find(
        { restaurantId: { $in: listRestaurantIDs } },
        undefined,
        {},
        { receptionStartTime: 1, receptionEndTime: 1 }
      )

      if (_isEmpty(restaurantVacantSeat)) {
        return groupAvailableRangeTimeInVacantSeat
      }

      for (const index in restaurantVacantSeat) {
        const entity: JSON = Helper.parseToJson(restaurantVacantSeat[index])
        const restaurantIdAsKey: string = _toString(_get(entity, 'restaurantId'))
        const rangeVisiting: Array<string> = Helper.rangeTwoTime(
          _get(entity, 'receptionStartTime'),
          _get(entity, 'receptionEndTime'),
          []
        )

        if (!_has(groupTimeAndRestaurantVacantSeat, restaurantIdAsKey)) {
          _set(groupTimeAndRestaurantVacantSeat, restaurantIdAsKey, [])
        }
        _set(entity, 'rangeVisiting', rangeVisiting)
        groupTimeAndRestaurantVacantSeat[restaurantIdAsKey].push(entity)
      }

      /**
       * Step 3:
       * Find all booked of restaurant in date
       */

      const groupRestaurantIDFromBookedRangeTime: object = {}

      const aggregateReservation: any = [
        {
          $addFields: {
            onlyDate: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$visitingDate'
              }
            }
          }
        }
      ]
      const aggregateReservationOr = {}
      aggregateReservationOr['$or'] = []

      if (!_isEmpty(listRestaurantIdsGroupDate)) {
        for (const indexDate in listRestaurantIdsGroupDate) {
          const restaurantIdCondition = _map(listRestaurantIdsGroupDate[indexDate], function (value) {
            return new mongoose.Types.ObjectId(value)
          })
          // Condition for aggregate
          // to find all booked with multiple condition
          aggregateReservationOr['$or'].push({
            $and: [
              { restaurantId: { $in: restaurantIdCondition } },
              { orderStatus: RESERVATION_STATUS_JSON.Reserved },
              { onlyDate: Helper.getSystemTime(indexDate).format('YYYY-MM-DD') }
            ]
          })
        }

        // Condition for aggregate
        // to find all booked with multiple condition
        aggregateReservation.push({
          $match: aggregateReservationOr
        })
      }

      const restaurantBooked: any = await ReservationModel.aggregate(aggregateReservation)

      if (!_isEmpty(restaurantBooked)) {
        for (const index in restaurantBooked) {
          const entity: JSON = Helper.parseToJson(restaurantBooked[index])
          const restaurantIdAsKey = _toString(_get(entity, 'restaurantId'))
          const vacantSeatIdAsKey = _toString(_get(entity, 'vacantSeatInfo._id'))
          const rangeVisiting = _get(entity, 'vacantSeatInfo.rangeVisiting', [])
          const visitingDateAsKey = Helper.getSystemTime(_get(entity, 'visitingDate'))
            .add(1, 'days')
            .format('YYYY-MM-DD')
          if (!_has(groupRestaurantIDFromBookedRangeTime, restaurantIdAsKey)) {
            _set(groupRestaurantIDFromBookedRangeTime, restaurantIdAsKey, {})
          }
          if (!_has(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey], visitingDateAsKey)) {
            _set(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey], visitingDateAsKey, {})
          }
          if (!_has(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][visitingDateAsKey], vacantSeatIdAsKey)) {
            _set(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][visitingDateAsKey], vacantSeatIdAsKey, [])
          }

          const addTimeToSameVacantSeat = _uniq(
            _concat(
              groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][visitingDateAsKey][vacantSeatIdAsKey],
              rangeVisiting
            )
          )
          groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][visitingDateAsKey][vacantSeatIdAsKey] =
            addTimeToSameVacantSeat
        }
      }

      /**
       * Find available time for booking
       */
      groupAvailableRangeTimeInVacantSeat = this.mapAvailableBookingTimeForEachRestaurant(
        listRestaurantIdsGroupDate,
        groupTimeAndRestaurantVacantSeat,
        restaurantOpenHours,
        groupRestaurantIDFromBookedRangeTime,
        groupAvailableRangeTimeInVacantSeat,
        originalDate,
        time
      )

      /**
       * Step 4
       * Find closing days of restaurant from database
       */
      let restaurantClosingDays: Array<object> = await this.restaurantClosingDayRepo.find({
        $and: [{ restaurantId: { $in: listRestaurantIDs } }]
      })
      restaurantClosingDays = Helper.parseToJson(restaurantClosingDays)
      if (!_isEmpty(restaurantClosingDays)) {
        // Check closing days and date
        for (const index in restaurantClosingDays) {
          const entity: JSON = Helper.parseToJson(restaurantClosingDays[index])
          const restaurantIdAsKey = _toString(_get(entity, 'restaurantId'))

          // Use original date from web to check
          for (const indexDate of date) {
            const convertBookedDateToCurrent = Helper.getSystemTime(originalDate[indexDate]).format('YYYY-MM-DD')
            if (this.checkIsClosingDays(convertBookedDateToCurrent, entity)) {
              _set(groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey], convertBookedDateToCurrent, [])
            }
          }
        }
      }

      return groupAvailableRangeTimeInVacantSeat
    } catch (error) {
      Loggers.consoleLog('getBookingTimeAvailable >>> getBookingTimeAvailable >>> error >>> ', error)
      throw error
    }
  }

  /**
   * Match between booking time available to each restaurant
   * @param listRestaurantIdsGroupDate
   * @param groupTimeAndRestaurantVacantSeat
   * @param restaurantOpenHours
   * @param groupRestaurantIDFromBookedRangeTime
   * @param groupAvailableRangeTimeInVacantSeat
   * @param originalDate
   * @returns
   */
  private mapAvailableBookingTimeForEachRestaurant(
    listRestaurantIdsGroupDate,
    groupTimeAndRestaurantVacantSeat,
    restaurantOpenHours,
    groupRestaurantIDFromBookedRangeTime,
    groupAvailableRangeTimeInVacantSeat,
    originalDate,
    time
  ) {
    for (const indexDate in listRestaurantIdsGroupDate) {
      const convertBookedDateToCurrent = Helper.getSystemTime(originalDate[indexDate]).format('YYYY-MM-DD')
      for (const restaurantIdAsKey in groupTimeAndRestaurantVacantSeat) {
        const listVacantSeat = Helper.parseToJson(groupTimeAndRestaurantVacantSeat[restaurantIdAsKey])

        // Re-check open hours
        const findOpenHours: object | undefined = _find(restaurantOpenHours, {
          restaurantId: new mongoose.Types.ObjectId(restaurantIdAsKey)
        })

        if (!_isNil(findOpenHours) && !_isEmpty(findOpenHours)) {
          const dateUTCForCheck = originalDate[indexDate]
          if (!this.checkIsOpenHours(dateUTCForCheck, Helper.parseToJson(findOpenHours), time)) {
            continue
          }
        }

        for (const index in listVacantSeat) {
          const entityVacantSeat = Helper.parseToJson(listVacantSeat[index])
          let rangeVisiting = _get(entityVacantSeat, 'rangeVisiting', [])
          const vacantSeatIdAsKey = _toString(_get(entityVacantSeat, '_id'))

          /**
           * Remove vacant seat has been booked
           * or not enough spaces
           */
          if (
            !_isNil(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey]) &&
            !_isEmpty(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey]) &&
            !_isNil(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][convertBookedDateToCurrent]) &&
            !_isEmpty(groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][convertBookedDateToCurrent]) &&
            !_isNil(
              groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][convertBookedDateToCurrent][vacantSeatIdAsKey]
            ) &&
            !_isEmpty(
              groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][convertBookedDateToCurrent][vacantSeatIdAsKey]
            )
          ) {
            rangeVisiting = _difference(
              rangeVisiting,
              groupRestaurantIDFromBookedRangeTime[restaurantIdAsKey][convertBookedDateToCurrent][vacantSeatIdAsKey]
            )
          }
          // Finished

          if (!_isEmpty(rangeVisiting)) {
            for (const time in rangeVisiting) {
              if (!_has(groupAvailableRangeTimeInVacantSeat, restaurantIdAsKey)) {
                _set(groupAvailableRangeTimeInVacantSeat, restaurantIdAsKey, {})
              }
              if (!_has(groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey], convertBookedDateToCurrent)) {
                _set(groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey], convertBookedDateToCurrent, [])
              }

              const indexTime: number = _findIndex(
                groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey][convertBookedDateToCurrent],
                {
                  time: rangeVisiting[time]
                }
              )

              if (indexTime < 0) {
                groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey][convertBookedDateToCurrent].push({
                  time: rangeVisiting[time],
                  more: [entityVacantSeat]
                })
              } else {
                groupAvailableRangeTimeInVacantSeat[restaurantIdAsKey][convertBookedDateToCurrent][indexTime][
                  'more'
                ].push(entityVacantSeat)
              }
            }
          }
        }
      }
    }
    return groupAvailableRangeTimeInVacantSeat
  }

  /**
   * Check open hours and date
   * @param date
   * @param openHours
   * @returns
   */
  public checkIsOpenHours(date: string, openHours: JSON, time?: string) {
    const convert: string = DISPLAY_FULLDAY_OF_WEEK[Helper.getSystemTime(date, 'YYYY-MM-DD HH:mm:ss').format('e')]
    const groupOpenHours: object = this.commonService.groupOpenHours(openHours)
    if (groupOpenHours[convert]['open']) return true

    const checkStartTime = Helper.getSystemTime(groupOpenHours[convert]['startTime'], 'YYYY-MM-DD HH:mm:ss')
    const checkEndTime = Helper.getSystemTime(groupOpenHours[convert]['endTime'], 'YYYY-MM-DD HH:mm:ss')
    if (checkEndTime.diff(checkStartTime) < 0) {
      return false
    } else {
      if (!_isNil(time) && !_isEmpty(time)) {
        const checkTime = Helper.getSystemTime(`${date} ${time}`, 'YYYY-MM-DD HH:mm:ss')
        if (checkTime.diff(checkStartTime) < 0 || checkTime.diff(checkEndTime) > 0) {
          return false
        }
      }
    }

    return false
  }

  /**
   * Check closing days and date
   * @param date
   * @param closingDays
   * @returns
   */
  public checkIsClosingDays(date: string, closingDays: JSON) {
    if (_includes(_get(closingDays, 'singleDate'), date)) return true
    return false
  }
}
