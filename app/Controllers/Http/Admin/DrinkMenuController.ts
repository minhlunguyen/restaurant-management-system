import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import { DrinkMenuRequest } from 'App/Request/DrinkMenuRequest'
import DrinkMenuService from 'App/Services/DrinkMenuService'
import { DrinkMenuListRequest } from 'App/Request/DrinkMenuListRequest'
import RestaurantService from 'App/Services/RestaurantService'

@inject(['App/Services/DrinkMenuService', 'App/Services/RestaurantService'])
export default class DrinkMenuController extends BaseController {
  constructor(protected drinkMenuService: DrinkMenuService, protected restaurantService: RestaurantService) {
    super()
    this.drinkMenuService = drinkMenuService
    this.restaurantService = restaurantService
  }

  /**
   * Create new drink menu
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    const payload = new DrinkMenuRequest(request)
    const entity = await this.drinkMenuService.createDrinkMenu(payload, {
      restaurantId: _get(request, 'restaurantInfo._id'),
      role: _get(request, 'userInfo.role')
    })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataDrinkMenu' })
    response.sendData(data)
  }

  /**
   * List drink menu
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new DrinkMenuListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.drinkMenuService.listDrinkMenu(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id'), role: _get(request, 'userInfo.role') },
      paging
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataDrinkMenuList' }
    )

    response.sendData(data)
  }

  /**
   * Show drink menu detail
   * @param HttpContextContract
   */
  public async detail({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.drinkMenuService.getById(id)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataDrinkMenu' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Edit drink menu profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new DrinkMenuRequest(request)
    payload.id = id

    const entity = await this.drinkMenuService.updateDrinkMenu(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataDrinkMenu' })
    response.sendData(data)
  }

  /**
   * Delete drink menu profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new DrinkMenuRequest(request)
    payload.id = id

    const entity = await this.drinkMenuService.deleteDrinkMenu(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataDrinkMenu' })
    response.sendData(data)
  }
}
