import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import VacantSeatService from 'App/Services/VacantSeatService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import BaseController from 'App/Controllers/Http/BaseController'
import { VacantSeatRequest } from 'App/Request/VacantSeatRequest'
import { VacantSeatListRequest } from 'App/Request/VacantSeatListRequest'
import RestaurantService from 'App/Services/RestaurantService'

@inject(['App/Services/VacantSeatService', 'App/Services/RestaurantService'])
export default class VacantSeatController extends BaseController {
  constructor(protected vacantSeatService: VacantSeatService, protected restaurantService: RestaurantService) {
    super()
    this.vacantSeatService = vacantSeatService
    this.restaurantService = restaurantService
  }

  /**
   * List VacantSeats
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new VacantSeatListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.vacantSeatService.listVacantSeats(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id'), role: _get(request, 'userInfo.role') },
      paging
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataVacantSeatList' }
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
      const entity = await this.vacantSeatService.getById(id)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataVacantSeat' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  public async create({ request, response }: HttpContextContract) {
    const payload = new VacantSeatRequest(request)

    const entity = await this.vacantSeatService.createVacantSeat(payload, {
      restaurantId: _get(request, 'restaurantInfo._id'),
      role: _get(request, 'userInfo.role')
    })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataVacantSeat' })
    response.sendData(data)
  }

  /**
   * Edit restaurant profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new VacantSeatRequest(request)
    payload.id = id

    const entity = await this.vacantSeatService.updateVacantSeat(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataVacantSeat' })
    response.sendData(data)
  }

  /**
   * Delete course profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new VacantSeatListRequest(request)
    _merge(payload, { id: id })

    const entity = await this.vacantSeatService.deleteVacantSeat(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataVacantSeat' })
    response.sendData(data)
  }
}
