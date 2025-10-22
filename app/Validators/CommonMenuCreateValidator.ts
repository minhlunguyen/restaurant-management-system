import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CommonMenuCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    common: schema.array().members(
      schema.object().members({
        menuName: schema.string({ trim: true }),
        menuPrice: schema.number([rules.unsigned(), rules.above(0)])
      })
    )
  })
  public messages = Helper.getMultiLang(this.ctx, 'validator', 'menuPayload')
}
