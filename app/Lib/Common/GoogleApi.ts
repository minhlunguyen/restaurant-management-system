import { identitytoolkit } from '@googleapis/identitytoolkit'
import Config from '@ioc:Adonis/Core/Config'
export default class GoogleApi {
  protected identityToolkit
  constructor() {
    this.identityToolkit = identitytoolkit({
      auth: Config.get('app.googleApiKey'),
      version: 'v3'
    })
  }
  /**
   * sendSms
   */
  public async sendSms(param: object) {
    return await this.identityToolkit.relyingparty.sendVerificationCode(param)
  }
  /**
   * verifySms
   */
  public async verifySms(param: object) {
    return await this.identityToolkit.relyingparty.verifyPhoneNumber(param)
  }
}
