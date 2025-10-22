import BaseRepo from 'App/Repositories/BaseRepo'
import RestaurantClosingDayModel from 'App/Models/RestaurantClosingDayModel'

class RestaurantClosingDayRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(RestaurantClosingDayModel)
  }
}

export default RestaurantClosingDayRepo
