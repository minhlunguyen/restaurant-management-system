import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class OpenHoursException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.OPEN_HOURS_NOT_FOUND.code
  public static messageDefault = ErrorCode.OPEN_HOURS_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(OpenHoursException.messageDefault, OpenHoursException.status)
    this.message = message || OpenHoursException.messageDefault
    this.code = code || OpenHoursException.codeDefault
    this.data = data
  }
}
