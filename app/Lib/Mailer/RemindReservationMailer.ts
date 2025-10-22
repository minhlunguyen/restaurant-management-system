import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_EMAIL, BRAND_NAME } from 'Config/constant'
export default class RemindReservationMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME, BRAND_EMAIL: BRAND_EMAIL }
    this.to = email
    this.template = 'remind_reservation'
    this.subject = `【${BRAND_NAME}】明日${data.visitingTime}のご予約のお知らせ`
  }
}
