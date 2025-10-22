import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class AppException extends Exception {
  public static status = 500
  public static codeDefault = ErrorCode.INTERNAL.code
  public static messageDefault = ErrorCode.INTERNAL.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(AppException.messageDefault, AppException.status)
    this.message = message || AppException.messageDefault
    this.code = code || AppException.codeDefault
    this.data = data
  }
}
