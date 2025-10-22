import BaseMailer from 'App/Lib/Mailer/BaseMailer'
import { BRAND_EMAIL, BRAND_NAME } from 'Config/constant'
export default class QuestionnaireMailer extends BaseMailer {
  constructor(protected email: string, protected data: any) {
    super()
    this.data = { ...data, BRAND_NAME: BRAND_NAME, BRAND_EMAIL: BRAND_EMAIL }
    this.to = email
    this.template = 'questionnaire'
    this.subject = `【${BRAND_NAME}】ご利用ありがとうございました。`
  }
}
