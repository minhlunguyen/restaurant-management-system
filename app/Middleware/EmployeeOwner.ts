import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import _isNil from 'lodash/isNil'
import _get from 'lodash/get'
import _first from 'lodash/first'
import _isEmpty from 'lodash/isEmpty'
import PermissionException from 'App/Exceptions/PermissionException'

export default class EmployeeOwner {
  public async handle({ request, params }: HttpContextContract, next: () => Promise<void>, repositories: String) {
    let { id } = params
    if (_isNil(id)) {
      id = request.only(['id'])
    }

    const { default: instance } = await import(`App/Repositories/${_first(repositories)}`)
    const repo = new instance()
    const entity = await repo.first({ _id: id })

    const userInfo = _get(request, 'userInfo')

    // Case: Reservation
    if ('ReservationRepo' === repositories) {
      if (!_isEmpty(entity) && entity.employeeName.toString() !== userInfo._id.toString()) {
        throw new PermissionException()
      }
    }

    await next()
  }
}
