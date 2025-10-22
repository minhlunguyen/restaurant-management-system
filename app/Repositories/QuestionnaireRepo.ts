import BaseRepo from 'App/Repositories/BaseRepo'
import QuestionnaireModel from 'App/Models/QuestionnaireModel'

class QuestionnaireRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(QuestionnaireModel)
  }
}

export default QuestionnaireRepo
