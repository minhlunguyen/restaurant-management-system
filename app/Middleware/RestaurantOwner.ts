import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import _get from 'lodash/get'
import _first from 'lodash/first'
import _isNil from 'lodash/isNil'
import _isEmpty from 'lodash/isEmpty'
import PermissionException from 'App/Exceptions/PermissionException'
import { ROLE_USER } from 'Config/constant'

export default class RestaurantOwner {
  public async handle({ request, params }: HttpContextContract, next: () => Promise<void>, repositories: String) {
    let { id } = params
    if (_isNil(id)) {
      id = request.only(['id'])
    }

    const { default: instance } = await import(`App/Repositories/${_first(repositories)}`)
    const repo = new instance()
    const entity = await repo.first({ _id: id })

    const restaurantInfo = _get(request, 'restaurantInfo')
    const userInfo = _get(request, 'userInfo')

    if (ROLE_USER.RESTAURANT === userInfo.role && !_isEmpty(entity)) {
      if (!_isNil(entity.restaurantId)) {
        if (entity.restaurantId.toString() !== restaurantInfo._id.toString()) {
          throw new PermissionException()
        }
      } else {
        if (entity._id.toString() !== restaurantInfo._id.toString()) {
          throw new PermissionException()
        }
      }
    }

    await next()
  }
}
