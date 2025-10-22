import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import CourseRepo from 'App/Repositories/CourseRepo'
import ErrorCode from 'App/Exceptions/ErrorCode'
import CourseException from 'App/Exceptions/CourseException'

import Loggers from 'App/Lib/Utils/Loggers'
import Helper from 'App/Lib/Common/Helper'
import { ROLE_USER } from 'Config/constant'

@inject(['App/Repositories/CourseRepo'])
export default class CourseService {
  constructor(protected courseRepo: CourseRepo) {
    this.courseRepo = courseRepo
  }

  /**
   * Create new user
   * @param payload
   * @returns
   */
  public async createCourse(payload, filter) {
    try {
      Loggers.consoleLog('create course', payload, filter)
      const { restaurantId, role } = filter
      if (role === ROLE_USER.RESTAURANT) {
        payload.restaurantId = restaurantId
      }
      if (!payload.restaurantId) {
        throw new CourseException()
      }
      // Check unique email/restaurant
      const row = await this.courseRepo.insert(payload)
      return row
    } catch (error) {
      Loggers.consoleError('create course error', error)
      throw new CourseException(ErrorCode.COURSE_ADD.msg, ErrorCode.COURSE_ADD.code)
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listCourses(filter: any, paging: object) {
    Loggers.consoleLog('listCourses', filter)
    let { keyword, order, orderBy, restaurantId, objectParamsStr, role } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}
    const objectParams = objectParamsStr ? JSON.parse(objectParamsStr) : {}
    if (!restaurantId && role === ROLE_USER.ADMIN && !_isNil(objectParams?.restaurantId)) {
      restaurantId = objectParams?.restaurantId
    }
    try {
      const pageObj = this.courseRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { restaurantId: restaurantId })

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.courseRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }]
      }

      if (!_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionKeyword)
      }

      return await this.courseRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listCourses', error)
      throw new CourseException()
    }
  }

  /**
   * Get by ID (with Deleted)
   * @param id
   * @returns
   */
  public async getByIdWithDeleted(id) {
    try {
      Loggers.consoleLog('Course >> getByIdWithDeleted', id)
      const entity = await this.courseRepo.findByIdWithDeleted(id)
      if (_isEmpty(entity)) {
        throw new CourseException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Course >> getByIdWithDeleted', error)
      throw error
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('Course >> getById', id)
      const entity = await this.courseRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new CourseException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Course >> getById', error)
      throw error
    }
  }

  /**
   * Update Course profile
   * @param payload
   * @returns
   */
  public async updateCourse(payload) {
    try {
      Loggers.consoleLog('updateCourse', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.courseRepo.update(entity, payload)
      return entity
    } catch (error) {
      Loggers.consoleError('updateCourse', error)
      if (error instanceof CourseException) {
        throw error
      }
      throw new CourseException(ErrorCode.COURSE_EDIT.msg, ErrorCode.COURSE_EDIT.code)
    }
  }
  /**
   * Delete Course profile
   * @param payload
   * @returns
   */
  public async deleteCourse(payload) {
    try {
      Loggers.consoleLog('deleteCourse', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      if (_isEmpty(entity)) {
        throw new CourseException()
      }

      await this.courseRepo.softDelete({ _id: id })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteCourse', error)
      if (error instanceof CourseException) {
        throw error
      }
      throw new CourseException(ErrorCode.COURSE_DELETE.msg, ErrorCode.COURSE_DELETE.code)
    }
  }
}
