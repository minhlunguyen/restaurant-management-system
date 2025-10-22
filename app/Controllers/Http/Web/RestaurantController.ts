import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import RestaurantService from 'App/Services/RestaurantService'
import CourseService from 'App/Services/CourseService'
import FavouriteService from 'App/Services/FavouriteService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _isNil from 'lodash/isNil'
import _first from 'lodash/first'
import _clone from 'lodash/clone'
import BaseController from 'App/Controllers/Http/BaseController'
import SearchRestaurantService from 'App/Services/SearchRestaurantService'
import { SearchRestaurantRequest } from 'App/Request/SearchRestaurantRequest'
import { RestaurantCheckReservationRequest } from 'App/Request/RestaurantCheckReservationRequest'
import { WebRestaurantListRequest } from 'App/Request/WebRestaurantListRequest'
import Helper from 'App/Lib/Common/Helper'
import RestaurantException from 'App/Exceptions/RestaurantException'
import { BookingTimeAvailableRequest } from 'App/Request/BookingTimeAvailableRequest'
import BookingTimeService from 'App/Services/BookingTimeService'
import CommonService from 'App/Services/CommonService'

@inject([
  'App/Services/RestaurantService',
  'App/Services/CourseService',
  'App/Services/SearchRestaurantService',
  'App/Services/FavouriteService',
  'App/Services/BookingTimeService',
  'App/Services/CommonService'
])
export default class RestaurantController extends BaseController {
  constructor(
    protected restaurantService: RestaurantService,
    protected courseService: CourseService,
    protected searchRestaurantService: SearchRestaurantService,
    protected favouriteService: FavouriteService,
    protected bookingTimeService: BookingTimeService,
    protected commonService: CommonService
  ) {
    super()
    this.restaurantService = restaurantService
    this.courseService = courseService
    this.searchRestaurantService = searchRestaurantService
    this.favouriteService = favouriteService
    this.bookingTimeService = bookingTimeService
    this.commonService = commonService
  }

  /**
   * Show restaurant detail
   * @param HttpContextContract
   */
  public async detail({ request, response, params }: HttpContextContract) {
    try {
      const { id } = params
      const employeeId = _get(request, 'userInfo._id')
      const rangeDate: Array<string> = Helper.listDayInWeek(Helper.getSystemTime().format('YYYY-MM-DD'), 4) // Range two weeks
      let entity = await this.restaurantService.getById(id)
      if (_isNil(entity['isActivated']) || !entity['isActivated']) {
        throw new RestaurantException()
      }
      // Merge relationship
      const relationData = await this.commonService.getRelation(entity, {
        closingDays: true,
        openHours: true
      })
      entity = await this.commonService.mergeRelatedInfo(entity, relationData)
      entity = _first(entity)

      /**
       * Don't allow display restaurant that have no open hours setting
       */
      if (_isNil(_get(entity, 'openHours', undefined))) {
        throw new RestaurantException()
      }
      // End

      // Get recommend date
      const payloadRecommend: object = {
        restaurantId: id,
        date: rangeDate,
        dateUTC: Helper.subtractRangeDateForUTC(rangeDate)
      }
      const recommendDate: object = await this.searchRestaurantService.recommendDate(payloadRecommend)
      _merge(entity, { recommendDate: recommendDate[id] })

      // Get list courses
      const course = await this.courseService.listCourses(
        { restaurantId: id, order: 'descend', orderBy: 'createdAt' },
        { page: 1, limit: 3 }
      )
      const favourite = await this.favouriteService.checkExist({ restaurantId: id, employeeId: employeeId })

      let dataInsert = { courseInfo: course.data, favourite: favourite }
      let employee = {
        ...entity,
        ...dataInsert
      }

      const data = await this.convertTypeMap({ data: employee }, { data: 'DataRestaurantWeb' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Search restaurant with conditions
   * @param HttpContextContract
   */
  public async search({ request, response }: HttpContextContract) {
    const filters: any = new SearchRestaurantRequest(request)
    const result = await this.searchRestaurantService.filterRestaurants(filters)
    const data = await this.convertTypeMap(
      {
        paginate: _get(result, 'paginate', {}),
        data: _get(result, 'data', {})
      },
      { paginate: 'Paginate', data: 'DataRestaurantListWeb' }
    )
    response.sendData(data)
  }

  /**
   * List restaurant with conditions
   * @param HttpContextContract
   */
  public async lists({ request, response }: HttpContextContract) {
    const filters: any = new WebRestaurantListRequest(request)
    const employeeId = _get(request, 'userInfo._id', null)

    const paging = request.only(['page', 'limit'])

    const result = await this.searchRestaurantService.listsRestaurant({ ...filters, employeeId: employeeId }, paging)
    const data = await this.convertTypeMap(
      {
        paginate: _get(result, 'paginate', {}),
        data: _get(result, 'data', {})
      },
      { paginate: 'Paginate', data: 'DataRestaurantListWeb' }
    )
    response.sendData(data)
  }
  /**
   * Restaurant check restaurant reservation
   * @param HttpContextContract
   */
  public async restaurantCheckReservation({ request, response }: HttpContextContract) {
    try {
      const userId = _get(request, 'userInfo._id')
      const role = _get(request, 'userInfo.role')
      const companyId = _get(request, 'userInfo.companyId')

      const condition = new RestaurantCheckReservationRequest(request)
      let entity = await this.restaurantService.checkRestaurantReservation(
        { ...condition, employeeId: userId, role: role, companyId: companyId },
        {
          company: true,
          openHours: true
        }
      )

      // Merge relationship
      const relationData = await this.commonService.getRelation([entity], {
        openHours: true
      })
      let entityMerge: JSON[] = await this.commonService.mergeRelatedInfo([entity], relationData)
      entity = _first(entityMerge)

      /**
       * Don't allow display restaurant that have no open hours setting
       */
      if (_isNil(_get(entity, 'openHours', undefined))) {
        throw new RestaurantException()
      }
      // End

      const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurantCheckReservationWeb' })
      response.sendData(data)
    } catch (error) {
      console.log('restaurantCheckReservation >> Error :>> ', error)
      throw error
    }
  }
  /**
   * Show restaurant menu list
   * @param HttpContextContract
   */
  public async listMenu({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.restaurantService.listMenu({ restaurantId: id })
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataRestaurantMenuWeb' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Get recommend booking date for restaurant in range date
   * @param HttpContextContract
   */
  public async recommend({ request, response, params }: HttpContextContract) {
    try {
      const { id } = params
      let startDate: string = _get(request.all(), 'startDate', Helper.getSystemTime().format('YYYY-MM-DD'))
      let endDate: string = _get(request.all(), 'endDate', Helper.getSystemTime().add(1, 'days').format('YYYY-MM-DD'))
      let startDateUTC: string = Helper.getSystemTime(_clone(startDate)).subtract(1, 'days').format('YYYY-MM-DD')
      let endDateUTC: string = Helper.getSystemTime(_clone(endDate)).subtract(1, 'days').format('YYYY-MM-DD')

      const rangeDate: Array<string> = Helper.listRangeDateFromStartEnd(startDate, endDate)
      const rangeDateUTC: Array<string> = Helper.listRangeDateFromStartEnd(startDateUTC, endDateUTC)
      const payload: object = { restaurantId: id, date: rangeDate, dateUTC: rangeDateUTC }
      const recommendDate: object = await this.searchRestaurantService.recommendDate(payload)
      response.sendData(
        await this.convertTypeMap({ data: { recommendDate: recommendDate[id] } }, { data: 'DataRestaurantWeb' })
      )
    } catch (error) {
      throw error
    }
  }

  /**
   * Get booking time available of restaurant
   * @param HttpContextContract
   */
  public async bookingTimeAvailable({ request, response, params }: HttpContextContract) {
    try {
      const { restaurantId } = params
      const payload = new BookingTimeAvailableRequest(request)
      _merge(payload, { restaurantId: restaurantId })
      const getBookingTimeAvailable = await this.bookingTimeService.getBookingTimeAvailable(payload)

      /**
       * Sort time asc
       */
      const convertBookedDateToCurrent = Helper.getSystemTime(_get(payload, 'date')).format('YYYY-MM-DD')
      const sortBookingTime = getBookingTimeAvailable[restaurantId][convertBookedDateToCurrent]?.sort((a, b) => {
        return parseInt(a.time.replace(':', '')) - parseInt(b.time.replace(':', ''))
      })
      // End
      response.sendData({ data: sortBookingTime })
    } catch (error) {
      throw error
    }
  }
}
