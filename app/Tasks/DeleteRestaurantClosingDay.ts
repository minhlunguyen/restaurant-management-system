import { BaseTask } from 'adonis5-scheduler/build'
import { Mongoose } from 'mongoose'
import Config from '@ioc:Adonis/Core/Config'
import { CRON_NAME, CRON_TIME_EXIST } from 'Config/constant'
import Loggers from 'App/Lib/Utils/Loggers'
import CronTabRepo from 'App/Repositories/CronTabRepo'

export default class DeleteRestaurantClosingDay extends BaseTask {
  public static get schedule() {
    return Config.get('constant.CRON_JOB.DELETE_RESTAURANT_CLOSING_DAY')
  }
  /**
   * Set enable use .lock file for block run retry task
   * Lock file save to `build/tmpTaskLock`
   */
  public static get useLock() {
    return false
  }

  public async handle() {
    const cronName = CRON_NAME.deleteRestaurantClosingDay
    Loggers.consoleLog('Run cron: ' + cronName)

    const { default: RestaurantModel } = await import('App/Models/RestaurantModel')
    const { default: RestaurantClosingDayModel } = await import('App/Models/RestaurantClosingDayModel')
    const { default: isEmpty } = await import('lodash/isEmpty')
    const { default: split } = await import('lodash/split')
    const { default: union } = await import('lodash/union')
    const { default: Helper } = await import('App/Lib/Common/Helper')
    const { default: Env } = await import('@ioc:Adonis/Core/Env')
    const uri = Env.get('DB_CONNECTION_URI')
    const mongoose = new Mongoose()
    mongoose.connect(uri)
    //Check have cron running
    const cronTabRepo = new CronTabRepo()
    const cronNameCondition = { cronName: cronName }
    await Helper.checkCronBeforeExecute(
      cronName,
      CRON_TIME_EXIST.deleteRestaurantClosingDay,
      cronTabRepo,
      cronNameCondition
    )

    try {
      const listRestaurants = await RestaurantModel.aggregate([
        {
          $match: {
            isDeleted: false,
            deletedAt: { $eq: null }
          }
        },
        {
          $lookup: {
            from: 'restaurant_closing_days',
            localField: '_id',
            foreignField: 'restaurantId',
            as: 'closingDays'
          }
        }
      ])

      const currentTime = Helper.getSystemTime()
      for (const restaurant of listRestaurants) {
        const closingDays = restaurant?.closingDays
        Loggers.consoleLog(`--->>>>>>>Restaurant: ${restaurant._id}`)
        if (isEmpty(closingDays)) {
          Loggers.consoleLog(`---Empty closingDays-------------->>>>>>> (skip)`)
          continue
        }
        const rangeDates = closingDays[0]?.rangeDate
        const closingDayMongoId = closingDays[0]?._id

        if (!isEmpty(rangeDates)) {
          const newRangeDates: any[] = []
          let newSingleDates: any[] = []
          for (const rangeDate of rangeDates) {
            const [startClosingDay, endClosingDay] = split(rangeDate, '-')
            const startOfDay = Helper.getSystemTime(
              startClosingDay === endClosingDay ? endClosingDay : startClosingDay,
              Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
            ).startOf('day')
            const endOfDay = Helper.getSystemTime(
              endClosingDay,
              Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
            ).endOf('day')
            if (endOfDay < currentTime) continue
            newRangeDates.push(rangeDate)
            const arrSingleDates = Helper.getListSingleDateFromRangeDate(startOfDay, endOfDay)
            newSingleDates = union(newSingleDates, arrSingleDates)
          }

          if (!isEmpty(newRangeDates) && !isEmpty(newSingleDates)) {
            await RestaurantClosingDayModel.updateOne(
              { _id: closingDayMongoId },
              {
                rangeDate: newRangeDates,
                singleDate: newSingleDates
              }
            )
            Loggers.consoleLog('-------------->>>>>>>UPDATED!!!')
          } else {
            await RestaurantClosingDayModel.deleteOne({ _id: closingDayMongoId })
            Loggers.consoleLog('-------------->>>>>>>DELETED!!!')
          }
        } else {
          await RestaurantClosingDayModel.deleteOne({ _id: closingDayMongoId })
          Loggers.consoleLog('-------------->>>>>>>DELETED!!!')
        }
      }
      await cronTabRepo.remove(cronNameCondition)
    } catch (error) {
      Loggers.consoleError(error)
    }

    mongoose.disconnect()
    Loggers.consoleLog('Finished!!')
  }
}
