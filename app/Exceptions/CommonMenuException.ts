import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class CommonMenuException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.COMMON_MENU_NOT_FOUND.code
  public static messageDefault = ErrorCode.COMMON_MENU_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(CommonMenuException.messageDefault, CommonMenuException.status)
    this.message = message || CommonMenuException.messageDefault
    this.code = code || CommonMenuException.codeDefault
    this.data = data
  }
}
