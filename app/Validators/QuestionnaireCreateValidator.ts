import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class QuestionnaireCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    reservationId: schema.string({ trim: true }),
    restaurantId: schema.string({ trim: true }),
    companyId: schema.string({ trim: true }),
    recommendation: schema.number([rules.unsigned()]),
    atmosphere: schema.number([rules.unsigned()]),
    privacy: schema.number([rules.unsigned()]),
    staffManners: schema.number([rules.unsigned()]),
    staffAttentiveness: schema.number([rules.unsigned()]),
    foodQuantity: schema.number([rules.unsigned()]),
    foodLevel: schema.number([rules.unsigned()]),
    mainGuestAge: schema.number([rules.unsigned()]),
    understandingGuestLevel: schema.number([rules.unsigned()]),
    meetingFrequency: schema.number([rules.unsigned()]),
    rating: schema.number([rules.unsigned()]),
    feedback: schema.string.optional({ trim: true }),
    visitingDate: schema.date()
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'questionnairePayload')
}
