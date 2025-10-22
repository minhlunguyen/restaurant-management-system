import { rules, schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class CourseCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    courseName: schema.string({ trim: true }, [rules.minLength(5), rules.maxLength(45)]),
    openBar: schema.string({ trim: true }),
    coursePrice: schema.number([rules.unsigned(), rules.above(0)]),
    courseDetail: schema.string({ trim: true }, [rules.minLength(5), rules.maxLength(200)]),
    courseImage: schema.array().members(schema.string())
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'menuPayload')
}
