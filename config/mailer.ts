import Env from '@ioc:Adonis/Core/Env'

export const mailOperator: string = Env.get('MAIL_OPERATOR', '')

//Web url
export const urlWebPage: string = Env.get('URL_WEB_PAGE', '')
export const urlMyPage: string = urlWebPage + 'my-page'
export const urlActiveSignup: string = urlWebPage + 'verify-email/?token=%s&email=%s'
export const urlResetPassword: string = urlWebPage + 'reset-password/?%s=%s&%s=%s'
export const urlQuestionnaire: string = urlWebPage + 'questionnaire/?id=%s'

// Admin url
export const urlAdminPage: string = Env.get('URL_ADMIN_PAGE', '')
export const urlAdminActiveSignup: string = urlAdminPage + 'verify-email/?token=%s&email=%s'
export const urlOrderDetail: string = urlAdminPage + 'order-management/%s'
export const urlInquiryDetail: string = urlAdminPage + 'inquiry/%s'
export const dispatchingDate = {
  cancelFreeDate: -4,
  cancelPayDate: -3
}

// Restaurant url
export const reservationDetail: string = urlAdminPage + 'reservation/%s'
