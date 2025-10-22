import BaseRepo from 'App/Repositories/BaseRepo'
import RestaurantModel from 'App/Models/RestaurantModel'

class RestaurantRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(RestaurantModel)
  }
  public async softDelete(conditions) {
    return await RestaurantModel.softDelete(conditions)
  }
}

export default RestaurantRepo
