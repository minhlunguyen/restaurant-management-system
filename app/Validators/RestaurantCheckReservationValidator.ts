import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class RestaurantCheckReservationValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    restaurantId: schema.string({ trim: true }),
    seatType: schema.string({ trim: true }),
    visitingDate: schema.date({ format: 'yyyy/MM/dd' }),
    visitingTime: schema.date({ format: 'HH:mm' }),
    numberOfVisitors: schema.number([rules.unsigned(), rules.above(0)])
  })
  public messages = Helper.getMultiLang(this.ctx, 'validator', 'reservationPayload')
}
