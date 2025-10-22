import BaseRepo from 'App/Repositories/BaseRepo'
import BillModel from 'App/Models/BillModel'

class BillRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(BillModel)
  }
}

export default BillRepo
