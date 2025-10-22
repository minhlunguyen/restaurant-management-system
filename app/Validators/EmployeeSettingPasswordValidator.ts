import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class EmployeeSettingPasswordValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    email: schema.string({ trim: false }, [rules.email()]),
    verifyToken: schema.string({}, [
      rules.minLength(Config.get('constant.employee.VERIFY_TOKEN_LENGTH')),
      rules.maxLength(Config.get('constant.employee.VERIFY_TOKEN_LENGTH'))
    ]),
    password: schema.string({ trim: false }, [
      rules.regex(new RegExp(Config.get('constant.employee.PASSWORD_RULE'))),
      rules.minLength(Config.get('constant.employee.PASSWORD_MIN')),
      rules.confirmed()
    ])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'verifyEmail')
}
