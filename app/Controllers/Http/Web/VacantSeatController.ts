import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import RestaurantService from 'App/Services/RestaurantService'
import CourseService from 'App/Services/CourseService'
import FavouriteService from 'App/Services/FavouriteService'
import { inject } from '@adonisjs/fold'
import BaseController from 'App/Controllers/Http/BaseController'
import SearchVacantSeatService from 'App/Services/SearchVacantSeatService'
import { SearchVacantSeatRequest } from 'App/Request/SearchVacantSeatRequest'

@inject(['App/Services/RestaurantService', 'App/Services/CourseService', 'App/Services/SearchVacantSeatService'])
export default class VacantSeatController extends BaseController {
  constructor(
    protected restaurantService: RestaurantService,
    protected courseService: CourseService,
    protected searchVacantSeatService: SearchVacantSeatService,
    protected favouriteService: FavouriteService
  ) {
    super()
    this.restaurantService = restaurantService
    this.courseService = courseService
    this.searchVacantSeatService = searchVacantSeatService
    this.favouriteService = favouriteService
  }

  /**
   * List and group seat type of vacant seat with conditions in from restaurant
   * @param HttpContextContract
   */
  public async listSeatType({ request, response }: HttpContextContract) {
    const filters: any = new SearchVacantSeatRequest(request)
    const result = await this.searchVacantSeatService.groupSeatType(filters)
    response.sendData({ data: result })
  }
}
