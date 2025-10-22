import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_EMAIL, BRAND_NAME } from 'Config/constant'
export default class EmployeeReservationCancelled extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME, BRAND_EMAIL: BRAND_EMAIL }
    this.to = email
    this.template = 'employee_reservation_cancelled'
    this.subject = `【${BRAND_NAME}】ご予約がキャンセルされました`
  }
}
