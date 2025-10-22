import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class RestaurantUpdateGoogleMapValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    lat: schema.number(),
    lng: schema.number()
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'restaurantPayload')
}
