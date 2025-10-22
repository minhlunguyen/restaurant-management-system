import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class ReservationChangeAmountValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    usageAmount: schema.number([rules.unsigned(), rules.above(0)]),
    numberOfVisitors: schema.number([rules.unsigned(), rules.above(0)])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'reservationPayload')
}
