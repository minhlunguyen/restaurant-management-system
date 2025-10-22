import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import CourseService from 'App/Services/CourseService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import { CourseRequest } from 'App/Request/CourseRequest'
import RestaurantService from 'App/Services/RestaurantService'
import { CourseMenuListRequest } from 'App/Request/CourseMenuListRequest'

@inject(['App/Services/CourseService', 'App/Services/RestaurantService'])
export default class CourseController extends BaseController {
  constructor(protected courseService: CourseService, protected restaurantService: RestaurantService) {
    super()
    this.courseService = courseService
    this.restaurantService = restaurantService
  }

  /**
   * Create new course
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    const payload = new CourseRequest(request)

    const entity = await this.courseService.createCourse(payload, {
      restaurantId: _get(request, 'restaurantInfo._id'),
      role: _get(request, 'userInfo.role')
    })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCourse' })
    response.sendData(data)
  }

  /**
   * List course
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new CourseMenuListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.courseService.listCourses(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id'), role: _get(request, 'userInfo.role') },
      paging
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataCourseList' }
    )

    response.sendData(data)
  }

  /**
   * Show course detail
   * @param HttpContextContract
   */
  public async detail({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.courseService.getByIdWithDeleted(id)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataCourse' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }
  /**
   * Edit course profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CourseRequest(request)
    payload.id = id

    const entity = await this.courseService.updateCourse(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCourse' })
    response.sendData(data)
  }

  /**
   * Delete course profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CourseRequest(request)
    payload.id = id

    const entity = await this.courseService.deleteCourse(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCourse' })
    response.sendData(data)
  }
}
