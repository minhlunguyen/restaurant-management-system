import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class InviteRestaurantMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME }
    this.to = email
    this.template = 'invite_restaurant'
    this.subject = `【${BRAND_NAME}】メールアドレス認証`
  }
}
