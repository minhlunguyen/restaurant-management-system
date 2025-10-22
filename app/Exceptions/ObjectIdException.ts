import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class ObjectIdException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.OBJECT_ID_INVALID.code
  public static messageDefault = ErrorCode.OBJECT_ID_INVALID.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(ObjectIdException.messageDefault, ObjectIdException.status)
    this.message = message || ObjectIdException.messageDefault
    this.code = code || ObjectIdException.codeDefault
    this.data = data
  }
}
