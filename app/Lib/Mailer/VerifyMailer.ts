import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import Config from '@ioc:Adonis/Core/Config'

export default class VerifyMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = {
      homePage: Config.get('mailer.urlWebPage'),
      myPage: Config.get('mailer.urlMyPage'),
      email: email
    }
    this.to = email
    this.template = 'user_verify'
    this.subject = '会員登録完了のお知らせ'
  }
}
