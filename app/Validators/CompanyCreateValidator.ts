import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CompanyCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    companyName: schema.string({ trim: false }),
    companyHp: schema.string({ trim: false }, [rules.url()]),
    presidentName: schema.string({ trim: false }),
    companyOperator: schema.string({ trim: false }),
    companyOperatorEmail: schema.string({ trim: false }, [rules.email()]),
    billManager: schema.string({ trim: false }),
    memo: schema.string({ trim: false }),
    numberOfEmployees: schema.number([rules.unsigned(), rules.above(0)]),
    industry: schema.array.optional().members(schema.string()),
    headOffice: schema.string({ trim: false }),
    tabPaymentMethod: schema.boolean.optional()
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'companyPayload')
}
