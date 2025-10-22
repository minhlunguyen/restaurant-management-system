import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class VacantSeatPayloadValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    type: schema.string({ trim: true }),
    seatName: schema.string({ trim: true }),
    seatImage: schema.string({ trim: true }),
    timeLimit: schema.number([rules.unsigned(), rules.above(0)]),
    numberOfPeopleAccepted: schema.number([rules.unsigned(), rules.above(0)]),
    receptionStartTime: schema.date({ format: 'HH:mm' }),
    receptionEndTime: schema.date({ format: 'HH:mm' }, [rules.afterField('receptionStartTime')]),
    designatedCourse: schema.string({ trim: true })
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'vacantSeatPayload')
}
