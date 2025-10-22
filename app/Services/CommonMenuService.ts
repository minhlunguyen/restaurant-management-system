import { inject } from '@adonisjs/fold'
import _map from 'lodash/map'
import _isEmpty from 'lodash/isEmpty'
import _omitBy from 'lodash/omitBy'
import _merge from 'lodash/merge'
import _isNil from 'lodash/isNil'
import CommonMenuRepo from 'App/Repositories/CommonMenuRepo'
import ErrorCode from 'App/Exceptions/ErrorCode'
import CommonMenuException from 'App/Exceptions/CommonMenuException'

import Loggers from 'App/Lib/Utils/Loggers'
import Helper from 'App/Lib/Common/Helper'
import { ROLE_USER } from 'Config/constant'
import CourseException from 'App/Exceptions/CourseException'

@inject(['App/Repositories/CommonMenuRepo'])
export default class CommonMenuService {
  constructor(protected commonMenuRepo: CommonMenuRepo) {
    this.commonMenuRepo = commonMenuRepo
  }

  /**
   * Create new common menu
   * @param payload
   * @returns
   */
  public async createCommonMenu(payload, filter) {
    try {
      Loggers.consoleLog('create common menu', payload, filter)
      const { restaurantId, role } = filter
      if (role === ROLE_USER.RESTAURANT) {
        payload.restaurantId = restaurantId
      }
      if (!payload.restaurantId) {
        throw new CourseException()
      }
      const dataInsert = _map(payload.common, (value) => {
        const data = {
          menuName: value.menuName,
          menuDetail: value.menuDetail,
          menuPrice: value.menuPrice,
          restaurantId: payload.restaurantId
        }
        return data
      })

      const row = await this.commonMenuRepo.insertMany(dataInsert)
      return row
    } catch (error) {
      Loggers.consoleError('create common menu error', error)
      throw new CommonMenuException(ErrorCode.COMMON_MENU_ADD.msg, ErrorCode.COMMON_MENU_ADD.code)
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listCommonMenu(filter: any, paging: object) {
    Loggers.consoleLog('listCommonMenu', filter)
    let { keyword, order, orderBy, restaurantId, objectParamsStr, role } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}
    const objectParams = objectParamsStr ? JSON.parse(objectParamsStr) : {}
    if (!restaurantId && role === ROLE_USER.ADMIN && !_isNil(objectParams?.restaurantId)) {
      restaurantId = objectParams?.restaurantId
    }
    try {
      const pageObj = this.commonMenuRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { restaurantId: restaurantId })

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.commonMenuRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }]
      }

      if (!_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionKeyword)
      }

      return await this.commonMenuRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listCommonMenu', error)
      throw new CommonMenuException()
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('CommonMenu >> getById', id)
      const entity = await this.commonMenuRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new CommonMenuException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('CommonMenu >> getById', error)
      throw error
    }
  }

  /**
   * Update common menu profile
   * @param payload
   * @returns
   */
  public async updateCommonMenu(payload) {
    try {
      Loggers.consoleLog('updateCommonMenu', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      const data = {
        menuName: payload.common[0].menuName,
        menuDetail: payload.common[0].menuDetail,
        menuPrice: payload.common[0].menuPrice
      }
      await this.commonMenuRepo.update(entity, data)
      return entity
    } catch (error) {
      Loggers.consoleError('updateCommonMenu', error)
      if (error instanceof CommonMenuException) {
        throw error
      }
      throw new CommonMenuException(ErrorCode.COMMON_MENU_EDIT.msg, ErrorCode.COMMON_MENU_EDIT.code)
    }
  }

  /**
   * Delete Course profile
   * @param payload
   * @returns
   */
  public async deleteCommonMenu(payload) {
    try {
      Loggers.consoleLog('deleteCommonMenu', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.commonMenuRepo.softDelete({ _id: id })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteCommonMenu', error)
      if (error instanceof CommonMenuException) {
        throw error
      }
      throw new CommonMenuException(ErrorCode.COMMON_MENU_DELETE.msg, ErrorCode.COMMON_MENU_DELETE.code)
    }
  }
}
