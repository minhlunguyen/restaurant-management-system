import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class RestaurantReservationCompleted extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME }
    this.to = email
    this.template = 'restaurant_reservation_completed'
    this.subject = `【新規予約】新しい予約が入りました。【${BRAND_NAME}予約】`
  }
}
