import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class RestaurantReservationCancelled extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = data
    this.to = email
    this.template = 'restaurant_reservation_cancelled'
    this.subject = `【予約キャンセル】予約内容がキャンセルされました。【${BRAND_NAME}予約】`
  }
}
