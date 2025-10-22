import BaseRepo from 'App/Repositories/BaseRepo'
import CompanyModel from 'App/Models/CompanyModel'

class CompanyRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(CompanyModel)
  }
  public async softDelete(conditions) {
    return await CompanyModel.softDelete(conditions)
  }
}

export default CompanyRepo
