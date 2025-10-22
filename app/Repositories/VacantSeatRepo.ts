import BaseRepo from 'App/Repositories/BaseRepo'
import VacantSeatModel from 'App/Models/VacantSeatModel'

class VacantSeatRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(VacantSeatModel)
  }
}

export default VacantSeatRepo
