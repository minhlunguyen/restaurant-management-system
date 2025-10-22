import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class CompanyException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.COMPANY_NOT_FOUND.code
  public static messageDefault = ErrorCode.COMPANY_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(CompanyException.messageDefault, CompanyException.status)
    this.message = message || CompanyException.messageDefault
    this.code = code || CompanyException.codeDefault
    this.data = data
  }
}
