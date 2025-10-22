import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class ChangeEmailMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME }
    this.to = email
    this.template = 'dashboard_change_email'
    this.subject = `【${BRAND_NAME}】メールアドレスが変更されました`
  }
}
