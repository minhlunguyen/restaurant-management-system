import BaseRepo from 'App/Repositories/BaseRepo'
import UserModel from 'App/Models/UserModel'

class UserRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(UserModel)
  }
  public async softDelete(conditions) {
    return await UserModel.softDelete(conditions)
  }
}

export default UserRepo
