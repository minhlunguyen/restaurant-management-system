import { schema } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Helper from 'App/Lib/Common/Helper'

export default class OperatorUploadImageValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    type: schema.enum(['RESTAURANT', 'COMPANY'] as const),
    mimeType: schema.enum(['image/jpeg', 'image/png'] as const),
    sizeType: schema.string(),
    fileName: schema.string(),
    fileContent: schema.string()
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'uploadImage')
}
