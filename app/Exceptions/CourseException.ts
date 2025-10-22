import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class CourseException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.COURSE_NOT_FOUND.code
  public static messageDefault = ErrorCode.COURSE_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(CourseException.messageDefault, CourseException.status)
    this.message = message || CourseException.messageDefault
    this.code = code || CourseException.codeDefault
    this.data = data
  }
}
