import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class VacantSeatException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.VACANT_SEAT_NOT_FOUND.code
  public static messageDefault = ErrorCode.VACANT_SEAT_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(VacantSeatException.messageDefault, VacantSeatException.status)
    this.message = message || VacantSeatException.messageDefault
    this.code = code || VacantSeatException.codeDefault
    this.data = data
  }
}
