import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class UpdateProfileValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    firstName: schema.string.optional({ trim: false }, [rules.maxLength(10)]),
    lastName: schema.string.optional({ trim: false }, [rules.maxLength(10)]),
    gender: schema.number.optional(),
    employeeStatus: schema.string.optional(),
    jobTitle: schema.string.optional(),
    dayOfBirth: schema.date.optional({}, [rules.before('today')]),
    phone: schema.string.optional({ trim: false }, [rules.regex(new RegExp(Config.get('constant.employee.PHONE')))]),
    location: schema.string.optional({ trim: false }, [rules.maxLength(10)])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'updateProfile')
}
