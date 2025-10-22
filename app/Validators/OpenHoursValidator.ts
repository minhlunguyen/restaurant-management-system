import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class OpenHoursValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    sunday: schema.boolean.optional(),
    sundayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('sunday', '=', true)]),
    sundayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('sundayStartTime'),
      rules.requiredWhen('sunday', '=', true)
    ]),

    monday: schema.boolean.optional(),
    mondayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('monday', '=', true)]),
    mondayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('mondayStartTime'),
      rules.requiredWhen('monday', '=', true)
    ]),

    tuesday: schema.boolean.optional(),
    tuesdayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('tuesday', '=', true)]),
    tuesdayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('tuesdayStartTime'),
      rules.requiredWhen('tuesday', '=', true)
    ]),

    wednesday: schema.boolean.optional(),
    wednesdayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('wednesday', '=', true)]),
    wednesdayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('wednesdayStartTime'),
      rules.requiredWhen('wednesday', '=', true)
    ]),

    thursday: schema.boolean.optional(),
    thursdayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('thursday', '=', true)]),
    thursdayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('thursdayStartTime'),
      rules.requiredWhen('thursday', '=', true)
    ]),

    friday: schema.boolean.optional(),
    fridayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('friday', '=', true)]),
    fridayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('fridayStartTime'),
      rules.requiredWhen('friday', '=', true)
    ]),

    saturday: schema.boolean.optional(),
    saturdayStartTime: schema.date.optional({ format: 'HH:mm' }, [rules.requiredWhen('saturday', '=', true)]),
    saturdayEndTime: schema.date.optional({ format: 'HH:mm' }, [
      rules.afterField('saturdayStartTime'),
      rules.requiredWhen('saturday', '=', true)
    ])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'openHours')
}
