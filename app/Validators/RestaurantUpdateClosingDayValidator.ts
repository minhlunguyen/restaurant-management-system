import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class RestaurantUpdateClosingDayValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    closingDays: schema.string({ trim: true })
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'restaurantPayload')
}
