import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import AppException from 'App/Exceptions/AppException'
import Validator from 'App/Validators/index'

export default class ValidateRequest {
  public async handle({ request }: HttpContextContract, next: () => Promise<void>, validateName: String) {
    if (_isEmpty(validateName)) {
      throw new AppException(`validation ${validateName} is empty, please check route`)
    }
    try {
      for (let i = 0; i < validateName.length; i++) {
        const key = _get(validateName, `${i}`)
        const validate = _get(Validator, key)
        if (!validate) {
          throw new AppException(`validation ${validateName} is not export`)
        }
        await request.validate(validate)
      }
    } catch (error) {
      throw error
    }
    await next()
  }
}
