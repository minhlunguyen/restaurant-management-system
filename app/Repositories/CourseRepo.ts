import BaseRepo from 'App/Repositories/BaseRepo'
import CourseModel from 'App/Models/CourseModel'

class CourseRepo extends BaseRepo {
  constructor() {
    super()
    this.setModel(CourseModel)
  }
  public async softDelete(conditions) {
    return await CourseModel.softDelete(conditions)
  }
}

export default CourseRepo
