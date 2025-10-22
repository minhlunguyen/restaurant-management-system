import OpenHoursRepo from 'App/Repositories/OpenHoursRepo'
import { inject } from '@adonisjs/fold'
import ErrorCode from 'App/Exceptions/ErrorCode'
import OpenHoursException from 'App/Exceptions/OpenHoursException'
import Loggers from 'App/Lib/Utils/Loggers'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import mongoose from 'mongoose'
import Helper from 'App/Lib/Common/Helper'

@inject(['App/Repositories/OpenHoursRepo'])
export default class OpenHoursService {
  constructor(protected openHoursRepo: OpenHoursRepo, protected restaurantRepo: RestaurantRepo) {
    this.openHoursRepo = openHoursRepo
    this.restaurantRepo = restaurantRepo
  }

  /**
   * Create openHours
   * @param payload
   * @returns
   */
  public async createOpenHoursByRestaurantId(payload) {
    try {
      Loggers.consoleLog('Open Hours >> createOpenHoursByRestaurantId', payload)
      const { restaurantId } = payload
      // Remove before insert
      await this.openHoursRepo.remove({ restaurantId: restaurantId })
      // Begin insert
      const result = await this.openHoursRepo.insert(payload)
      if (result) {
        //Check show or hidden
        let entityRestaurant = await this.restaurantRepo.findById(payload.restaurantId)

        const flagRestaurantOpenHour = Helper.checkRestaurantOpenHoursIsActivated(result)
        const flagRestaurantInfo = Helper.checkRestaurantIsActivated(entityRestaurant)

        let isActivated = flagRestaurantOpenHour && flagRestaurantInfo ? true : false

        if (isActivated !== entityRestaurant.isActivated) {
          await this.restaurantRepo.update(entityRestaurant, { isActivated: isActivated })
        }
      }
      return result
    } catch (error) {
      Loggers.consoleError('Open Hours >> createOpenHoursByRestaurantId error', error)
      throw new OpenHoursException(
        error.message || ErrorCode.OPEN_HOURS_ADD.msg,
        error.code || ErrorCode.OPEN_HOURS_ADD.code
      )
    }
  }

  /**
   * Get by RESTAURANT ID
   * @param id
   * @returns
   */
  public async getByRestaurantId(payload) {
    try {
      Loggers.consoleLog('Open Hours >> getByRestaurantId', payload)
      const { restaurantId } = payload
      return await this.openHoursRepo.first({ restaurantId: new mongoose.Types.ObjectId(restaurantId) })
    } catch (error) {
      Loggers.consoleError('Open Hours >> getByRestaurantId error', error)
      throw error
    }
  }

  /**
   * Delete all Open Hours by RESTAURANT ID
   * @param payload
   * @returns
   */
  public async deleteOpenHoursByRestaurantId(payload) {
    try {
      Loggers.consoleLog('Open Hours >> deleteOpenHoursByRestaurantId', payload)
      const { restaurantId } = payload
      await this.openHoursRepo.remove({ restaurantId: new mongoose.Types.ObjectId(restaurantId) })
    } catch (error) {
      Loggers.consoleError('Open Hours >> deleteOpenHoursByRestaurantId error', error)
      if (error instanceof OpenHoursException) {
        throw error
      }
      throw new OpenHoursException(ErrorCode.OPEN_HOURS_DELETE.msg, ErrorCode.OPEN_HOURS_DELETE.code)
    }
  }
}
