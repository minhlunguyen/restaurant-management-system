/*eslint-disable*/
import Mail from '@ioc:Adonis/Addons/Mail'
import Config from '@ioc:Adonis/Core/Config'
import _isEmpty from 'lodash/isEmpty'
import AppException from 'App/Exceptions/AppException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import Loggers from 'App/Lib/Utils/Loggers'
export default class BaseMailer {
  protected to: string
  protected subject: string
  protected template: string
  protected data: any
  constructor() {}
  public async sendMail() {
    Loggers.consoleLog('Begin sendMail() :>>>>>> ')
    const from: string = Config.get('constant.system.MAIL_FROM') || ''
    if (_isEmpty(from)) {
      throw new AppException(ErrorCode.MAILER_SEND_FROM_ERROR.msg, ErrorCode.MAILER_SEND_FROM_ERROR.code)
    }
    try {
      return await Mail.send((message) => {
        message
          .from(from)
          .to(this.to)
          .subject(this.subject)
          .htmlView(`emails/${this.template}`, this.data)
      })
    } catch (error) {
      Loggers.consoleLog('sendMail() :>> ', error)
      throw new AppException(ErrorCode.MAILER_SEND_ERROR.msg, ErrorCode.MAILER_SEND_ERROR.code)
    }
  }
}
