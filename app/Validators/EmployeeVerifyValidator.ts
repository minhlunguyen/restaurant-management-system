import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class EmployeeVerifyValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    email: schema.string({ trim: false }, [rules.email()]),
    verifyToken: schema.string({}, [
      rules.minLength(Config.get('constant.employee.VERIFY_TOKEN_LENGTH')),
      rules.maxLength(Config.get('constant.employee.VERIFY_TOKEN_LENGTH'))
    ])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'verifyEmail')
}
