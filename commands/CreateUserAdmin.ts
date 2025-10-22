import { BaseCommand } from '@adonisjs/core/build/standalone'
import { Mongoose } from 'mongoose'

export default class CreateUserAdmin extends BaseCommand {
  /**
   * Command name is used to run the command
   */
  public static commandName = 'create:user_admin'

  /**
   * Command description is displayed in the "help" output
   */
  public static description = ''

  public static settings = {
    loadApp: true,
    stayAlive: false
  }

  public async run() {
    const { default: HashUtil } = await import('App/Lib/Utils/HashUtil')
    const { default: UserModel } = await import('App/Models/UserModel')
    const { default: Config } = await import('@ioc:Adonis/Core/Config')
    const { default: Env } = await import('@ioc:Adonis/Core/Env')
    const { default: Auth0Management } = await import('App/Lib/Common/Auth0Management')
    const uri = Env.get('DB_CONNECTION_URI')
    const mongoose = new Mongoose()
    mongoose.connect(uri)

    //create admin
    const adminEmail = Env.get('SEEDER_ADMIN_USER_EMAIL')
    const adminPassword = Env.get('SEEDER_ADMIN_USER_PASSWORD')
    const adminUser = {
      username: adminEmail,
      email: adminEmail,
      password: await HashUtil.hash({ password: adminPassword }),
      name: 'Admin',
      role: Config.get('constant.ROLE_USER.ADMIN'),
      status: Config.get('constant.employee.STATUS.ACTIVE')
    }
    await UserModel.create(adminUser)
    mongoose.disconnect()
    try {
      const auth0Api = new Auth0Management()
      await auth0Api.callApi({
        path: 'users',
        method: 'post',
        data: {
          email: adminEmail,
          password: adminPassword,
          name: 'Admin',
          connection: 'Username-Password-Authentication'
        }
      })
    } catch (err) {
      this.logger.info(err)
    }
    console.log('FINISH RUNNING')
  }
}
