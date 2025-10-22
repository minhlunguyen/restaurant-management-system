import BaseRepo from 'App/Repositories/BaseRepo'
import BillCompanyModel from 'App/Models/BillCompanyModel'

class BillCompanyRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(BillCompanyModel)
  }
}

export default BillCompanyRepo
