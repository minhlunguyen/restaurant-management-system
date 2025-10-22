import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CommonMenuUpdateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    drink: schema.array().members(
      schema.object().members({
        category: schema.string({ trim: true }),
        drinkName: schema.string({ trim: true }),
        drinkPrice: schema.number([rules.unsigned(), rules.above(0)])
      })
    )
  })
  public messages = Helper.getMultiLang(this.ctx, 'validator', 'menuPayload')
}
