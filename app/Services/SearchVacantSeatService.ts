import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _forEach from 'lodash/forEach'
import _has from 'lodash/has'
import _isNil from 'lodash/isNil'
import _findIndex from 'lodash/findIndex'
import Loggers from 'App/Lib/Utils/Loggers'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import FavouriteService from 'App/Services/FavouriteService'
import BookingTimeService from 'App/Services/BookingTimeService'
import VacantSeatException from 'App/Exceptions/VacantSeatException'
import Helper from 'App/Lib/Common/Helper'

@inject([
  'App/Repositories/ReservationRepo',
  'App/Repositories/VacantSeatRepo',
  'App/Services/FavouriteService',
  'App/Services/BookingTimeService'
])
export default class SearchVacantSeatService {
  constructor(
    protected reservationRepo: ReservationRepo,
    protected vacantSeatRepo: VacantSeatRepo,
    protected favouriteService: FavouriteService,
    protected bookingTimeService: BookingTimeService
  ) {
    this.reservationRepo = reservationRepo
    this.vacantSeatRepo = vacantSeatRepo
    this.favouriteService = favouriteService
    this.bookingTimeService = bookingTimeService
  }

  /**
   * Group seat type from find all data with conditions, run data, pagination and relationship
   * @param conditions
   * @param pagination
   * @returns
   */
  public async groupSeatType(payload) {
    Loggers.consoleLog('SearchVacantSeatService >>> groupSeatType >>> ', payload)
    try {
      let { time, date, restaurantId } = payload
      // Step 1:
      // Get available booking time
      const findBookingTimeAvailable: object = await this.bookingTimeService.getBookingTimeAvailable(payload)
      const convertBookedDateToCurrent = Helper.getSystemTime(date).format('YYYY-MM-DD')
      const getBookingTimeAvailable = findBookingTimeAvailable[restaurantId][convertBookedDateToCurrent]
      if (_isEmpty(getBookingTimeAvailable)) return {}

      // Step 2:
      // Find time
      const pathFind = Helper.parseToJson({ time: time })
      const index = _findIndex(getBookingTimeAvailable, pathFind)
      if (_isNil(getBookingTimeAvailable[index])) return {}

      // Step 3:
      // Begin group seat type
      const groupSeatType: object = {}
      _forEach(getBookingTimeAvailable[index]['more'], function (item) {
        if (!_has(groupSeatType, item.type)) {
          groupSeatType[item.type] = []
        }
        groupSeatType[item.type].push(item)
      })
      return groupSeatType
    } catch (error) {
      Loggers.consoleError('SearchVacantSeatService >>> groupSeatType >>> ', error)
      throw new VacantSeatException()
    }
  }
}
