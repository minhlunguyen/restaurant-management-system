import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class UserCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    email: schema.string({ trim: false }, [rules.email()]),
    verifyToken: schema.string({})
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'employeeCreate')
}
