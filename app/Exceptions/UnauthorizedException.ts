import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class UnauthorizedException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.UNAUTH.code
  public static messageDefault = ErrorCode.UNAUTH.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(UnauthorizedException.messageDefault, UnauthorizedException.status)
    this.message = message || UnauthorizedException.messageDefault
    this.code = code || UnauthorizedException.codeDefault
    this.data = data
  }
}
