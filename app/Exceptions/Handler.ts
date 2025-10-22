import Logger from '@ioc:Adonis/Core/Logger'
import _get from 'lodash/get'
import _forOwn from 'lodash/forOwn'
import HttpExceptionHandler from '@ioc:Adonis/Core/HttpExceptionHandler'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import ErrorCode from 'App/Exceptions/ErrorCode'
import Helper from 'App/Lib/Common/Helper'

export default class ExceptionHandler extends HttpExceptionHandler {
  constructor() {
    super(Logger)
  }

  public async handle(error, ctx: HttpContextContract) {
    // set default value
    let status = error.status || 500
    let code = error.code || ErrorCode.INTERNAL.code
    let message = error.message || ErrorCode.INTERNAL.msg
    let errors: Array<any> = []
    let data = error.data || {}

    // get error for validation
    if (code === ErrorCode.VALIDATOR.code && error.messages) {
      if (error.messages.errors) {
        errors = error.messages.errors
        message = `${_get(error.messages.errors, '[0].field')}:${_get(error.messages.errors, '[0].message')}`
      } else {
        message = ErrorCode.VALIDATOR.msg
        _forOwn(error.messages, function (value, key) {
          errors.push({
            field: key,
            message: value
          })
        })
      }
    } else {
      message = Helper.getMultiLang(ctx, 'message', `exceptionMessage.${message}`)
    }
    if (!message) {
      message = Helper.getMultiLang(ctx, 'message', `exceptionMessage.${ErrorCode.INTERNAL.msg}`)
    }
    ctx.response.status(status).send({
      data,
      error: {
        code,
        message,
        errors
      }
    })
  }
}
