import { BaseTask } from 'adonis5-scheduler/build'
import { Mongoose } from 'mongoose'
import Config from '@ioc:Adonis/Core/Config'
import Loggers from 'App/Lib/Utils/Loggers'
import { BILL_STATUS_JSON } from 'Config/constant'
import BillRepo from 'App/Repositories/BillRepo'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import CronTabRepo from 'App/Repositories/CronTabRepo'
import { CRON_NAME, CRON_TIME_EXIST } from 'Config/constant'

export default class GenerateBillMonth extends BaseTask {
  public static get schedule() {
    // Run at 00:00:00 every month first day
    return Config.get('constant.CRON_JOB.GENERATE_BILL_MONTH')
  }
  /**
   * Set enable use .lock file for block run retry task
   * Lock file save to `build/tmpTaskLock`
   */
  public static get useLock() {
    return false
  }

  public async handle() {
    const cronName = CRON_NAME.generateBill
    Loggers.consoleLog('Run cron: ' + cronName)

    const { default: Helper } = await import('App/Lib/Common/Helper')

    const dayInMonth: string = Helper.getSystemTime().format('D')
    const dayEndOfMonth: string = Helper.getSystemTime().endOf('month').format('D')
    if (dayInMonth !== dayEndOfMonth) {
      Loggers.consoleLog('Today is not end of month')
      return
    }
    const { default: RestaurantModel } = await import('App/Models/RestaurantModel')
    const {default: _size} = await import('lodash/size') // eslint-disable-line
    const {default: _isEmpty} = await import('lodash/isEmpty') // eslint-disable-line
    const {default: _forEach} = await import('lodash/forEach') // eslint-disable-line
    const { default: Env } = await import('@ioc:Adonis/Core/Env')
    const uri = Env.get('DB_CONNECTION_URI')
    const mongoose = new Mongoose()
    mongoose.connect(uri)
    //Check have cron running
    const cronTabRepo = new CronTabRepo()
    const cronNameCondition = { cronName: cronName }
    await Helper.checkCronBeforeExecute(cronName, CRON_TIME_EXIST.generateBill, cronTabRepo, cronNameCondition)

    //last month
    const startOfMonth = Helper.getTimeJPToUTC(Helper.getSystemTime().startOf('month'))
    const endOfMonth = Helper.getTimeJPToUTC(Helper.getSystemTime().endOf('month'))
    const currentTime = Helper.getSystemTime()
    try {
      const list: any = await RestaurantModel.find()
      Loggers.consoleLog(`Find restaurant create bill with conditions: ${_size(list)}`)

      const reservationRepo = new ReservationRepo()
      const billRepo = new BillRepo()
      if (!_isEmpty(list)) {
        _forEach(list, async function (value) {
          Loggers.consoleLog(`Begin run create bill ${value?.name} : ${startOfMonth}->${endOfMonth}`)
          const billCreate = {
            beginDate: startOfMonth,
            endDate: endOfMonth,
            restaurantId: value?._id
          }

          let { beginDate, endDate, restaurantId } = billCreate

          try {
            const condition = await Helper.conditionBill(restaurantId, beginDate, endDate)
            const arrSumUsageAmount = await reservationRepo.aggregate([
              { $match: condition },
              {
                $group: {
                  _id: 'null',
                  sum_usage_amount: { $sum: '$usageAmount' }
                }
              }
            ])
            const billData = await billRepo.find({
              restaurantId: restaurantId,
              monthBill: endOfMonth.format('YYYY-MM')
            })
            const enableGenerateBill = _isEmpty(billData) && endOfMonth.isBefore(currentTime) ? true : false

            if (enableGenerateBill) {
              const billObject = await billRepo.insert({
                monthBill: endDate.format('YYYY-MM'),
                restaurantId: restaurantId,
                totalUsageAmount: arrSumUsageAmount[0]?.sum_usage_amount || 0,
                status: BILL_STATUS_JSON.PreApp
              })

              await reservationRepo.updateMany(condition, { $set: { billId: billObject?._id } })
            }
            await cronTabRepo.remove(cronNameCondition)
            return false
          } catch (error) {
            Loggers.consoleError('createGenerateBill', error)
          }
        })
      }
    } catch (error) {
      Loggers.consoleError(error)
    }

    mongoose.disconnect()
    Loggers.consoleLog('Finished!!')
  }
}
