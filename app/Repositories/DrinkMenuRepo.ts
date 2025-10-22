import BaseRepo from 'App/Repositories/BaseRepo'
import DrinkMenuModel from 'App/Models/DrinkMenuModel'

class DrinkMenuRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(DrinkMenuModel)
  }
  public async softDelete(conditions) {
    return await DrinkMenuModel.softDelete(conditions)
  }
}

export default DrinkMenuRepo
