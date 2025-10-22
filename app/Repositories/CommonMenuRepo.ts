import BaseRepo from 'App/Repositories/BaseRepo'
import CommonMenuModel from 'App/Models/CommonMenuModel'

class CommonMenuRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(CommonMenuModel)
  }
  public async softDelete(conditions) {
    return await CommonMenuModel.softDelete(conditions)
  }
}

export default CommonMenuRepo
