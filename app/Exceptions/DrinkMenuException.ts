import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class DrinkMenuException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.DRINK_MENU_NOT_FOUND.code
  public static messageDefault = ErrorCode.DRINK_MENU_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(DrinkMenuException.messageDefault, DrinkMenuException.status)
    this.message = message || DrinkMenuException.messageDefault
    this.code = code || DrinkMenuException.codeDefault
    this.data = data
  }
}
