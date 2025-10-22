import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class ForgotPasswordCheckValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    token: schema.string({}),
    email: schema.string({ trim: true }, [rules.email()])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'forgetPasswordCheck')
}
