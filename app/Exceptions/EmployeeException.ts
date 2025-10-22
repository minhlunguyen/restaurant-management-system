import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class EmployeeException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.EMPLOYEE_EXIST.code
  public static messageDefault = ErrorCode.EMPLOYEE_EXIST.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(EmployeeException.messageDefault, EmployeeException.status)
    this.message = message || EmployeeException.messageDefault
    this.code = code || EmployeeException.codeDefault
    this.data = data
  }
}
