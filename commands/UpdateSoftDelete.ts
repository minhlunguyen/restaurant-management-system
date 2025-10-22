import { BaseCommand } from '@adonisjs/core/build/standalone'
import { Mongoose } from 'mongoose'

export default class UpdateSoftDelete extends BaseCommand {
  /**
   * Command name is used to run the command
   */
  public static commandName = 'update_soft_delete'

  /**
   * Command description is displayed in the "help" output
   */
  public static description = ''

  public static settings = {
    /**
     * Set the following value to true, if you want to load the application
     * before running the command. Don't forget to call `node ace generate:manifest`
     * afterwards.
     */
    loadApp: true,

    /**
     * Set the following value to true, if you want this command to keep running until
     * you manually decide to exit the process. Don't forget to call
     * `node ace generate:manifest` afterwards.
     */
    stayAlive: false
  }

  public async run() {
    const { default: RestaurantModel } = await import('App/Models/RestaurantModel')
    const { default: CommonMenuModel } = await import('App/Models/CommonMenuModel')
    const { default: CourseModel } = await import('App/Models/CourseModel')
    const { default: DrinkMenuModel } = await import('App/Models/DrinkMenuModel')
    const { default: VacantSeatModel } = await import('App/Models/VacantSeatModel')
    const { default: CompanyModel } = await import('App/Models/CompanyModel')
    const { default: EmployeeModel } = await import('App/Models/EmployeeModel')
    const { default: Env } = await import('@ioc:Adonis/Core/Env')
    const uri = Env.get('DB_CONNECTION_URI')
    const mongoose = new Mongoose()
    mongoose.connect(uri)

    // Add field on restaurant table
    this.logger.info('Add field on restaurant table')
    await RestaurantModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await RestaurantModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on common menu table
    this.logger.info('Add field on common menu table')
    await CommonMenuModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await CommonMenuModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on course table
    this.logger.info('Add field on course table')
    await CourseModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await CourseModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on drink menu table
    this.logger.info('Add field on drink menu table')
    await DrinkMenuModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await DrinkMenuModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on vacant seat table
    this.logger.info('Add field on vacant seat table')
    await VacantSeatModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await VacantSeatModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on company table
    this.logger.info('Add field on company table')
    await CompanyModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await CompanyModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })

    // Add field on employee table
    this.logger.info('Add field on employee table')
    await EmployeeModel.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } }, { multi: true })
    await EmployeeModel.updateMany({ deletedAt: { $exists: false } }, { $set: { deletedAt: null } }, { multi: true })
    mongoose.disconnect()

    this.logger.success('FINISHED.')
  }
}
