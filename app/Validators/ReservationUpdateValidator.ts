import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class ReservationUpdateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    visitingDate: schema.date({ format: 'yyyy-MM-dd HH:mm:ss' }),
    visitingTime: schema.date({ format: 'HH:mm' }),
    numberOfVisitors: schema.number(),
    purpose: schema.string({ trim: true }),
    paymentMethod: schema.string({ trim: true })
  })
  public messages = Helper.getMultiLang(this.ctx, 'validator', 'reservationPayload')
}
