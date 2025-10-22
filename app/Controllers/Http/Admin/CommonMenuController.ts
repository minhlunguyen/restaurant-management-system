import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import { inject } from '@adonisjs/fold'
import BaseController from 'App/Controllers/Http/BaseController'
import { CommonMenuRequest } from 'App/Request/CommonMenuRequest'
import CommonMenuService from 'App/Services/CommonMenuService'
import { CommonMenuListRequest } from 'App/Request/CommonMenuListRequest'
import _get from 'lodash/get'
import RestaurantService from 'App/Services/RestaurantService'

@inject(['App/Services/CommonMenuService', 'App/Services/RestaurantService'])
export default class CommonMenuController extends BaseController {
  constructor(protected commonMenuService: CommonMenuService, protected restaurantService: RestaurantService) {
    super()
    this.commonMenuService = commonMenuService
    this.restaurantService = restaurantService
  }

  /**
   * Create new common menu
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    const payload = new CommonMenuRequest(request)
    const entity = await this.commonMenuService.createCommonMenu(payload, {
      restaurantId: _get(request, 'restaurantInfo._id'),
      role: _get(request, 'userInfo.role')
    })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCommonMenu' })
    response.sendData(data)
  }

  /**
   * List common menu
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new CommonMenuListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.commonMenuService.listCommonMenu(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id'), role: _get(request, 'userInfo.role') },
      paging
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataCommonMenuList' }
    )

    response.sendData(data)
  }

  /**
   * Show common menu detail
   * @param HttpContextContract
   */
  public async detail({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.commonMenuService.getById(id)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataCommonMenu' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Edit common menu profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CommonMenuRequest(request)
    payload.id = id

    const entity = await this.commonMenuService.updateCommonMenu(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCommonMenu' })
    response.sendData(data)
  }

  /**
   * Delete common menu profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CommonMenuRequest(request)
    payload.id = id

    const entity = await this.commonMenuService.deleteCommonMenu(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCommonMenu' })
    response.sendData(data)
  }
}
