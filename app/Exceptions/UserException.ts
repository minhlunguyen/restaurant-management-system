import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class UserException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.USER_EXIST.code
  public static messageDefault = ErrorCode.USER_EXIST.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(UserException.messageDefault, UserException.status)
    this.message = message || UserException.messageDefault
    this.code = code || UserException.codeDefault
    this.data = data
  }
}
