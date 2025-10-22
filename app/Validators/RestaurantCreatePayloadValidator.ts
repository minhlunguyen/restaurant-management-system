import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class RestaurantCreatePayloadValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    name: schema.string({ trim: false }, [rules.maxLength(30)]),
    email: schema.string({ trim: true })
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'restaurantPayload')
}
