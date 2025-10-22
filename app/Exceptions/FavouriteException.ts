import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class FavouriteException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.FAVOURITE_NOT_FOUND.code
  public static messageDefault = ErrorCode.FAVOURITE_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(FavouriteException.messageDefault, FavouriteException.status)
    this.message = message || FavouriteException.messageDefault
    this.code = code || FavouriteException.codeDefault
    this.data = data
  }
}
