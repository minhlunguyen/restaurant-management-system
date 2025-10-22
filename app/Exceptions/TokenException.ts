import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class TokenException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.TOKEN_INVALID.code
  public static messageDefault = ErrorCode.TOKEN_INVALID.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(TokenException.messageDefault, TokenException.status)
    this.message = message || TokenException.messageDefault
    this.code = code || TokenException.codeDefault
    this.data = data
  }
}
