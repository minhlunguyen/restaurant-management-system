import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CompanyChangeTabPaymentValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    tabPaymentMethod: schema.boolean()
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'companyPayload')
}
