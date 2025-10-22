import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import FavouriteService from 'App/Services/FavouriteService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import { FavouriteListRequest } from 'App/Request/FavouriteListRequest'
import { FavouriteRequest } from 'App/Request/FavouriteRequest'

@inject(['App/Services/FavouriteService'])
export default class FavouriteController extends BaseController {
  constructor(protected favouriteService: FavouriteService) {
    super()
    this.favouriteService = favouriteService
  }

  /**
   * List favorites
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new FavouriteListRequest(request)
    const paging = request.only(['page', 'limit'])
    const employeeId = _get(request, 'userInfo._id')
    const result = await this.favouriteService.listFavourites(
      { ...filters, employeeId: employeeId },
      paging,
      {
        restaurant: true
      },
      {
        restaurant: { name: 1, photos: 1, area: 1, nearestStation: 1 }
      }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataFavouriteList' }
    )
    response.sendData(data)
  }

  public async create({ request, response }: HttpContextContract) {
    const payload = new FavouriteRequest(request)
    const employeeId = _get(request, 'userInfo._id')
    const entity = await this.favouriteService.createFavourite({ ...payload, employeeId: employeeId })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataFavourite' })
    response.sendData(data)
  }

  /**
   * Delete favourite
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new FavouriteRequest(request)
    payload.id = id
    payload.employeeId = _get(request, 'userInfo._id')

    const entity = await this.favouriteService.deleteFavourite(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataFavourite' })
    response.sendData(data)
  }
}
