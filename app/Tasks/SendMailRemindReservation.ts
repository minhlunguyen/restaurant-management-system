import { BaseTask } from 'adonis5-scheduler/build'
import { Mongoose } from 'mongoose'
import Config from '@ioc:Adonis/Core/Config'
import { CRON_NAME, CRON_TIME_EXIST, RESERVATION_STATUS_JSON, PURPOSE_TEXT } from 'Config/constant'
import Loggers from 'App/Lib/Utils/Loggers'
import CronTabRepo from 'App/Repositories/CronTabRepo'
import Helper from 'App/Lib/Common/Helper'
import ConvertUtil from 'App/Lib/Common/ConvertUtil'
import RemindReservationMailer from 'App/Lib/Mailer/RemindReservationMailer'

export default class SendMailRemindReservation extends BaseTask {
  public static get schedule() {
    return Config.get('constant.CRON_JOB.REMIND_RESERVATION')
  }
  /**
   * Set enable use .lock file for block run retry task
   * Lock file save to `build/tmpTaskLock`
   */
  public static get useLock() {
    return false
  }

  public async handle() {
    const cronName = CRON_NAME.remindReservation
    Loggers.consoleLog('Run cron: ' + cronName)

    const { default: ReservationModel } = await import('App/Models/ReservationModel')
    const { default: isEmpty } = await import('lodash/isEmpty')
    const { default: Env } = await import('@ioc:Adonis/Core/Env')
    const uri = Env.get('DB_CONNECTION_URI')
    const mongoose = new Mongoose()
    mongoose.connect(uri)

    //Check have cron running
    const cronTabRepo = new CronTabRepo()
    const cronNameCondition = { cronName: cronName }
    await Helper.checkCronBeforeExecute(cronName, CRON_TIME_EXIST.remindReservation, cronTabRepo, cronNameCondition)

    try {
      const addOneDay = Helper.getSystemTime().add(1, 'day')
      const startTime = Helper.getTimeUTCToJP(addOneDay.clone().startOf('day'), -Config.get('constant.JP_UTC'))
      const endTime = Helper.getTimeUTCToJP(addOneDay.clone().endOf('day'), -Config.get('constant.JP_UTC'))

      const listReservations = await ReservationModel.aggregate([
        {
          $match: {
            orderStatus: RESERVATION_STATUS_JSON.Reserved,
            visitingDate: { $gte: new Date(startTime.format()), $lte: new Date(endTime.format()) }
          }
        },
        {
          $lookup: {
            from: 'employees',
            localField: 'employeeName',
            foreignField: '_id',
            as: 'employee'
          }
        },
        {
          $lookup: {
            from: 'restaurants',
            localField: 'restaurantId',
            foreignField: '_id',
            as: 'restaurant'
          }
        },
        {
          $lookup: {
            from: 'courses',
            localField: 'menu',
            foreignField: '_id',
            as: 'course'
          }
        }
      ])

      if (!isEmpty(listReservations)) {
        for (const reservation of listReservations) {
          Loggers.consoleLog(`--->>>>>>>Reservation: ${reservation._id}`)
          const employeeInfo = reservation?.employee[0] || null
          const restaurantInfo = reservation?.restaurant[0] || null
          const courseInfo = reservation?.course[0] || null
          await this.sendMail(reservation, employeeInfo, restaurantInfo, courseInfo)
        }
      }
    } catch (error) {
      Loggers.consoleError(error)
    }

    mongoose.disconnect()
    Loggers.consoleLog('Finished!!')
  }

  protected async sendMail(reservationEntity, employeeInfo, restaurantInfo, courseInfo) {
    try {
      // Send email notification to employee
      const data: object = {
        employeeName: employeeInfo?.lastName + employeeInfo?.firstName,
        visitingDate: ConvertUtil.convertToDateTime(
          Helper.convertUTCZeroToJP(reservationEntity.visitingDate),
          Config.get('constant.datetime.YEAR_MONTH_DATE_JP')
        ),
        visitingTime: reservationEntity.visitingTime,
        reservationId: reservationEntity._id,
        restaurantName: restaurantInfo.name || '-',
        numberOfVisitors: reservationEntity.numberOfVisitors,
        purpose: PURPOSE_TEXT[reservationEntity.purpose] || '-',
        courseName: courseInfo?.courseName || '-',
        bookingPrice: reservationEntity?.bookingInfo?.bookingPrice
          ? Helper.formatCurrencyJPY(reservationEntity?.bookingInfo?.bookingPrice)
          : '-'
      }
      const remindReservation = new RemindReservationMailer(employeeInfo.email, data)
      await remindReservation.sendMail()
    } catch (error) {
      Loggers.consoleError(error)
    }
  }
}
