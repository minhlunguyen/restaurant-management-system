import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _isEmpty from 'lodash/isEmpty'
import { inject } from '@adonisjs/fold'
import BaseController from 'App/Controllers/Http/BaseController'
import ReservationService from 'App/Services/ReservationService'
import RestaurantService from 'App/Services/RestaurantService'
import { EmployeeReservationUsageRequest } from 'App/Request/EmployeeReservationUsageRequest'
import { ReservationListRequest } from 'App/Request/ReservationListRequest'
import { RESERVATION_STATUS_JSON } from 'Config/constant'
import { ReservationRequest } from 'App/Request/ReservationRequest'
import ReservationException from 'App/Exceptions/ReservationException'
import ErrorCode from 'App/Exceptions/ErrorCode'

@inject(['App/Services/ReservationService', 'App/Services/RestaurantService'])
export default class ReservationController extends BaseController {
  constructor(protected reservationService: ReservationService, protected restaurantService: RestaurantService) {
    super()
    this.reservationService = reservationService
    this.restaurantService = restaurantService
  }

  /**
   * List usage analysis
   * @param HttpContextContract
   */
  public async usageInfo({ request, response, params }: HttpContextContract) {
    const { status } = params
    const filters = new EmployeeReservationUsageRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.reservationService.listUsageInfoByEmployeeId(
      { ...filters, orderStatus: status },
      paging,
      {
        restaurant: true,
        company: true
      },
      {
        restaurant: { name: 1, photos: 1 }
      }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataReservationList' }
    )
    response.sendData(data)
  }

  /**
   * Reservation details
   * @param HttpContextContract
   */
  public async details({ request, response, params }: HttpContextContract) {
    const { id } = params
    const filters = new EmployeeReservationUsageRequest(request)

    const entity = await this.reservationService.getReservationDetailsWithEmployeeId(
      { ...filters, id: id },
      {
        employee: true,
        restaurant: true,
        company: true,
        course: true
      },
      {
        employee: { firstName: 1, lastName: 1, phone: 1, email: 1 },
        restaurant: { name: 1, photos: 1, nearestStation: 1, area: 1, evaluationPoint: 1, checkPoint: 1, genre: 1 },
        course: { courseDetail: 1, courseImage: 1, courseName: 1, coursePrice: 1 }
      }
    )
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * reservation change status
   * @param param
   */
  public async changeCancelStatus({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new EmployeeReservationUsageRequest(request)
    _merge(payload, {
      status: RESERVATION_STATUS_JSON.Canceled,
      id: id
    })

    const entity: any = await this.reservationService.changeStatusReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * latest Reservation
   * @param HttpContextContract
   */
  public async latestReservation({ request, response }: HttpContextContract) {
    const filters = new ReservationListRequest(request)
    const paging = { page: 1 }
    const userId = _get(request, 'userInfo._id')
    let entity: any = await this.reservationService.latestReservation(
      { ...filters, employeeName: userId },
      paging,
      {
        restaurant: true
      },
      {
        restaurant: { name: 1, photos: 1 }
      }
    )
    const result = entity.length > 0 ? entity[0] : []
    const data = await this.convertTypeMap({ data: result }, { data: 'WebDataReservation' })
    response.sendData(data)
  }
  /**
   * Create new reservation
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    const payload = new ReservationRequest(request)
    const userInfo = _get(request, 'userInfo')
    if (!_isEmpty(userInfo)) {
      payload.employeeName = userInfo._id
      payload.companyId = userInfo.companyId
    } else {
      throw new ReservationException(ErrorCode.RESERVATION_ADD.msg, ErrorCode.RESERVATION_ADD.code)
    }
    payload.orderStatus = RESERVATION_STATUS_JSON.Reserved
    const entity = await this.reservationService.createReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }
}
