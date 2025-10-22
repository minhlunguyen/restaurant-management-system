import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class SearchVacantSeatValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    restaurantId: schema.string({ trim: true }),
    date: schema.date.optional({ format: 'yyyy-MM-dd HH:mm:ss' }, [rules.afterOrEqual('today')]),
    time: schema.date.optional({ format: 'HH:mm' })
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'searchVacantSeat')
}
