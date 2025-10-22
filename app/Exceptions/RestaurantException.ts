import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class RestaurantException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.RESTAURANT_NOT_FOUND.code
  public static messageDefault = ErrorCode.RESTAURANT_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(RestaurantException.messageDefault, RestaurantException.status)
    this.message = message || RestaurantException.messageDefault
    this.code = code || RestaurantException.codeDefault
    this.data = data
  }
}
