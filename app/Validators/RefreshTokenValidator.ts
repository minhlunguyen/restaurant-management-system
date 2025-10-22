import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'

export default class RefreshTokenValidator {
  constructor(protected ctx: HttpContextContract) {}
  public schema = schema.create({
    refreshToken: schema.string({}, [rules.minLength(Config.get('constant.employee.REFESH_TOKEN_LENGTH'))]),
    deviceId: schema.string({})
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'refreshToken')
}
