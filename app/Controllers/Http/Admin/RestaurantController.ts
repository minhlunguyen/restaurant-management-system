import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import RestaurantService from 'App/Services/RestaurantService'
import OpenHoursService from 'App/Services/OpenHoursService'
import CommonService from 'App/Services/CommonService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _first from 'lodash/first'
import BaseController from 'App/Controllers/Http/BaseController'
import { RestaurantRequest } from 'App/Request/RestaurantRequest'
import RestaurantException from 'App/Exceptions/RestaurantException'
import { RestaurantListRequest } from 'App/Request/RestaurantListRequest'
import { OpenHoursRequest } from 'App/Request/OpenHoursRequest'
import { RestaurantUpdateClosingDayRequest } from 'App/Request/RestaurantUpdateClosingDayRequest'
import { RestaurantUpdateGoogleMapRequest } from 'App/Request/RestaurantUpdateGoogleMapRequest'

@inject(['App/Services/RestaurantService', 'App/Services/OpenHoursService', 'App/Services/CommonService'])
export default class RestaurantController extends BaseController {
  constructor(
    protected restaurantService: RestaurantService,
    protected openHoursService: OpenHoursService,
    protected commonService: CommonService
  ) {
    super()
    this.restaurantService = restaurantService
    this.openHoursService = openHoursService
    this.commonService = commonService
  }

  /**
   * List restaurants
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new RestaurantListRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.restaurantService.listRestaurants(filters, paging)
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataRestaurantList' }
    )

    response.sendData(data)
  }

  /**
   * Show restaurant detail
   * @param HttpContextContract
   */
  public async detail({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.restaurantService.getByIdWithDeleted(id, {
        closingDays: true,
        openHours: true
      })
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurant' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Show restaurant detail by email
   * @param HttpContextContract
   */
  public async detailByEmail({ request, response }: HttpContextContract) {
    try {
      let entity = _get(request, 'restaurantInfo')
      const relationData = await this.commonService.getRelation(entity, {
        closingDays: true,
        openHours: true
      })
      entity = await this.commonService.mergeRelatedInfo(entity, relationData)
      entity = _first(entity)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurant' })
      response.sendData(data)
    } catch (error) {
      throw new RestaurantException()
    }
  }

  public async create({ request, response }: HttpContextContract) {
    const payload = new RestaurantRequest(request)

    const entity = await this.restaurantService.createRestaurant(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurant' })
    response.sendData(data)
  }

  /**
   * Edit restaurant profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new RestaurantRequest(request)
    _merge(payload, { id: id })

    const entity = await this.restaurantService.updateRestaurant(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurant' })
    response.sendData(data)
  }

  /**
   * Delete restaurant profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new RestaurantRequest(request)
    payload.id = id

    const entity = await this.restaurantService.deleteRestaurant(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurant' })
    response.sendData(data)
  }

  /**
   * Restaurant set open hours
   * @param param0
   */
  public async updateOpenHours({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new OpenHoursRequest(request)
    _merge(payload, { restaurantId: id })

    await this.openHoursService.createOpenHoursByRestaurantId(payload)
    response.sendData({ data: payload })
  }
  public async updateClosingDays({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new RestaurantUpdateClosingDayRequest(request)
    payload.id = id
    const entity = await this.restaurantService.updateRestaurantClosingDays(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurantClosingDay' })
    response.sendData(data)
  }
  public async updateGoogleMap({ request, response, params }: HttpContextContract) {
    const payload = new RestaurantUpdateGoogleMapRequest(request, params)
    const entity = await this.restaurantService.updateRestaurantGoogleMap(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurantGoogleMap' })
    response.sendData(data)
  }

  public async deleteClosingDays({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new RestaurantUpdateClosingDayRequest(request)
    payload.id = id
    const entity = await this.restaurantService.deleteRestaurantClosingDays(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurantClosingDay' })
    response.sendData(data)
  }
}
