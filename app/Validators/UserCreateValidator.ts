import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class UserCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    email: schema.string({ trim: false }, [rules.email()]),
    password: schema.string({ trim: false }, [
      rules.regex(new RegExp(Config.get('constant.employee.PASSWORD_RULE'))),
      rules.minLength(Config.get('constant.employee.PASSWORD_MIN'))
    ]),
    role: schema.string({})
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'employeeCreate')
}
