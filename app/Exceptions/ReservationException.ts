import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class ReservationException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.RESERVATION_NOT_FOUND.code
  public static messageDefault = ErrorCode.RESERVATION_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(ReservationException.messageDefault, ReservationException.status)
    this.message = message || ReservationException.messageDefault
    this.code = code || ReservationException.codeDefault
    this.data = data
  }
}
