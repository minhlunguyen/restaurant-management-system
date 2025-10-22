import BaseRepo from 'App/Repositories/BaseRepo'
import ReservationModel from 'App/Models/ReservationModel'

class ReservationRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(ReservationModel)
  }
}

export default ReservationRepo
