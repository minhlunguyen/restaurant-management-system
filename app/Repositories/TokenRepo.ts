import BaseRepo from 'App/Repositories/BaseRepo'
import TokenModel from 'App/Models/TokenModel'

class TokenRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(TokenModel)
  }
}

export default TokenRepo
