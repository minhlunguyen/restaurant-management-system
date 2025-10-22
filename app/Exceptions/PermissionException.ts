import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class PermissionException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.UNAUTH_ACCESS_DENINED.code
  public static messageDefault = ErrorCode.UNAUTH_ACCESS_DENINED.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(PermissionException.messageDefault, PermissionException.status)
    this.message = message || PermissionException.messageDefault
    this.code = code || PermissionException.codeDefault
    this.data = data
  }
}
