import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CreateGenerateBillValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    beginDate: schema.date.optional({ format: 'yyyy-MM-dd' }),
    endDate: schema.date.optional({ format: 'yyyy-MM-dd' })
  })
  public messages = Helper.getMultiLang(this.ctx, 'validator', 'companyPayload')
}
