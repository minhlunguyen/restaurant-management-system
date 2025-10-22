import BaseRepo from 'App/Repositories/BaseRepo'
import OpenHoursModel from 'App/Models/OpenHoursModel'

class OpenHoursRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(OpenHoursModel)
  }
}

export default OpenHoursRepo
