import BaseRepo from 'App/Repositories/BaseRepo'
import EmployeeModel from 'App/Models/EmployeeModel'

class EmployeeRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(EmployeeModel)
  }
  public async softDelete(conditions) {
    return await EmployeeModel.softDelete(conditions)
  }
}

export default EmployeeRepo
