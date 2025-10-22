import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class ReservationListSearchValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    beginCreatedAt: schema.date.optional({ format: 'yyyy-MM-dd HH:mm:ss' }),
    endCreatedAt: schema.date.optional({ format: 'yyyy-MM-dd HH:mm:ss' })
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'reservationPayload')
}
