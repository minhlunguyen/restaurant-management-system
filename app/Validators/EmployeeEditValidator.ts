import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'
import _values from 'lodash/values'

export default class EmployeeEditValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    lastName: schema.string.optional({ trim: true }, [
      rules.maxLength(Config.get('constant.employee.MAXLENGTH_RULE.LASTNAME'))
    ]),
    firstName: schema.string.optional({ trim: true }, [
      rules.maxLength(Config.get('constant.employee.MAXLENGTH_RULE.FIRSTNAME'))
    ]),
    email: schema.string.optional({ trim: false }, [rules.email()]),
    employeeId: schema.number.optional([rules.unsigned()]),
    gender: schema.number.optional([rules.in(_values(Config.get('constant.employee.GENDER')))]),
    dayOfBirth: schema.date.optional({ format: 'yyyy-MM-dd' }),
    phone: schema.string.optional({ trim: true }, [rules.regex(new RegExp(Config.get('constant.employee.PHONE')))]),
    employeeStatus: schema.string.optional({ trim: false }, [
      rules.in(_values(Config.get('constant.employee.EMPLOYEE_STATUS')))
    ]),
    location: schema.string.optional({ trim: true }, [
      rules.maxLength(Config.get('constant.employee.MAXLENGTH_RULE.LOCATION'))
    ])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'employeeCreate')
}
