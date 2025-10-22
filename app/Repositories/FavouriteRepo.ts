import BaseRepo from 'App/Repositories/BaseRepo'
import FavouriteModel from 'App/Models/FavouriteModel'

class FavouriteRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(FavouriteModel)
  }
}

export default FavouriteRepo
