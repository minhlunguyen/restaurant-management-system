import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_NAME } from 'Config/constant'
export default class RestaurantReservationChanged extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = data
    this.to = email
    this.template = 'restaurant_reservation_changed'
    this.subject = `【予約変更】予約内容が変更されました。【${BRAND_NAME}予約】`
  }
}
