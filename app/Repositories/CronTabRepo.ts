import BaseRepo from 'App/Repositories/BaseRepo'
import CronTabModel from 'App/Models/CronTabModel'

class CronTabRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(CronTabModel)
  }
}

export default CronTabRepo
