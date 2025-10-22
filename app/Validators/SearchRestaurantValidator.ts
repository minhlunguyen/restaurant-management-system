import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class SearchRestaurantValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    purpose: schema.array.optional().members(schema.string({ trim: true })),
    area: schema.array.optional().members(schema.string({ trim: true })),
    date: schema.date.optional({ format: 'yyyy-MM-dd HH:mm:ss' }, [rules.afterOrEqual('today')]),
    time: schema.date.optional({ format: 'HH:mm' }),
    numberOfPeople: schema.number.optional([rules.unsigned(), rules.above(0)]),
    limit: schema.number.optional([rules.unsigned(), rules.above(0)]),
    page: schema.number.optional([rules.unsigned(), rules.above(0)])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'searchRestaurant')
}
