import { Exception } from '@adonisjs/core/build/standalone'
import ErrorCode from 'App/Exceptions/ErrorCode'

export default class QuestionnaireException extends Exception {
  public static status = 403
  public static codeDefault = ErrorCode.QUESTIONNAIRE_NOT_FOUND.code
  public static messageDefault = ErrorCode.QUESTIONNAIRE_NOT_FOUND.msg
  public data = {}

  constructor(message = '', code = '', data = {}) {
    super(QuestionnaireException.messageDefault, QuestionnaireException.status)
    this.message = message || QuestionnaireException.messageDefault
    this.code = code || QuestionnaireException.codeDefault
    this.data = data
  }
}
