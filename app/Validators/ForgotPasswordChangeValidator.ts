import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class ForgotPasswordChangeValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    token: schema.string({}),
    email: schema.string({ trim: true }, [rules.email()]),
    password: schema.string({ trim: false }, [
      rules.regex(new RegExp(Config.get('constant.employee.PASSWORD_RULE'))),
      rules.minLength(Config.get('constant.employee.PASSWORD_MIN')),
      rules.confirmed()
    ])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'forgetPasswordChange')
}
