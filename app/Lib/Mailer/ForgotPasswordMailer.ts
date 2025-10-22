import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class ForgotPasswordMail extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME }
    this.to = email
    this.template = 'forget_password'
    this.subject = `【${BRAND_NAME}】パスワード再設定URLの送付`
  }
}
