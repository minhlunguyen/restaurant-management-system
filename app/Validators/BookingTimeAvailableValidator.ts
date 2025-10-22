import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class BookingTimeAvailableValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    date: schema.date({ format: 'yyyy-MM-dd HH:mm:ss' }, [rules.afterOrEqual('today')])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'bookingTimeAvailable')
}
