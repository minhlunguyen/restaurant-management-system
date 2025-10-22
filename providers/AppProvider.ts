import { ApplicationContract } from '@ioc:Adonis/Core/Application'
import GoogleApi from 'App/Lib/Common/GoogleApi'

export default class AppProvider {
  constructor(protected app: ApplicationContract) {}

  public register() {
    // Register your own bindings
    this.app.container.singleton('GoogleApi', () => {
      return new GoogleApi()
    })
  }

  public async boot() {
    const Response = this.app.container.use('Adonis/Core/Response')

    // eslint-disable-next-line camelcase
    Response.macro('sendData', function (payload, code, errors, error_code) {
      code = Number(code) || 200
      this.status(code).json({ payload, errors, error_code })
      return this
    })
  }

  public async ready() {
    // App is ready
    const scheduler = this.app.container.use('Adonis/Addons/Scheduler')
    scheduler.run()
  }

  public async shutdown() {
    // Cleanup, since app is going down
  }
}
