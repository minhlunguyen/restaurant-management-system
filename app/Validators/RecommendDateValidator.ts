import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'

export default class RecommendDateValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    startDate: schema.date({ format: 'yyyy-MM-dd' }),
    endDate: schema.date({ format: 'yyyy-MM-dd' }, [rules.afterField('startDate')])
  })

  public messages = this.ctx.i18n.validatorMessages('validator.recommendDate')
}
