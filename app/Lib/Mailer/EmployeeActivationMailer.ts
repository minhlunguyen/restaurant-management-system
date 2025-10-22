import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class EmployeeActivationMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME }
    this.to = email
    this.template = 'employee_activation'
    this.subject = `【${BRAND_NAME}】本パスワード設定完了のご案内`
  }
}
