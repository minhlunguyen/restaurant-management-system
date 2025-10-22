import { inject } from '@adonisjs/fold'
import _map from 'lodash/map'
import _isEmpty from 'lodash/isEmpty'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import DrinkMenuRepo from 'App/Repositories/DrinkMenuRepo'
import ErrorCode from 'App/Exceptions/ErrorCode'
import DrinkMenuException from 'App/Exceptions/DrinkMenuException'

import Loggers from 'App/Lib/Utils/Loggers'
import Helper from 'App/Lib/Common/Helper'
import { ROLE_USER } from 'Config/constant'
import CourseException from 'App/Exceptions/CourseException'

@inject(['App/Repositories/DrinkMenuRepo'])
export default class DrinkMenuService {
  constructor(protected drinkMenuRepo: DrinkMenuRepo) {
    this.drinkMenuRepo = drinkMenuRepo
  }

  /**
   * Create new drink menu
   * @param payload
   * @returns
   */
  public async createDrinkMenu(payload, filter) {
    try {
      Loggers.consoleLog('create drink menu', payload, filter)
      const { restaurantId, role } = filter
      if (role === ROLE_USER.RESTAURANT) {
        payload.restaurantId = restaurantId
      }
      if (!payload.restaurantId) {
        throw new CourseException()
      }
      const dataInsert = _map(payload.drink, (value) => {
        const data = {
          category: value.category,
          drinkName: value.drinkName,
          drinkPrice: value.drinkPrice,
          restaurantId: payload.restaurantId
        }
        return data
      })

      const row = await this.drinkMenuRepo.insertMany(dataInsert)
      return row
    } catch (error) {
      Loggers.consoleError('create drink menu error', error)
      throw new DrinkMenuException(ErrorCode.COMMON_MENU_ADD.msg, ErrorCode.COMMON_MENU_ADD.code)
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listDrinkMenu(filter: any, paging: object) {
    Loggers.consoleLog('listDrinkMenu', filter)
    let { keyword, order, orderBy, restaurantId, objectParamsStr, role } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}
    const objectParams = objectParamsStr ? JSON.parse(objectParamsStr) : {}
    if (!restaurantId && role === ROLE_USER.ADMIN && !_isNil(objectParams?.restaurantId)) {
      restaurantId = objectParams?.restaurantId
    }
    try {
      const pageObj = this.drinkMenuRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { restaurantId: restaurantId })

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.drinkMenuRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }]
      }

      if (!_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionKeyword)
      }

      return await this.drinkMenuRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listDrinkMenu', error)
      throw new DrinkMenuException()
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('DrinkMenu >> getById', id)
      const entity = await this.drinkMenuRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new DrinkMenuException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('DrinkMenu >> getById', error)
      throw error
    }
  }

  /**
   * Update drink menu profile
   * @param payload
   * @returns
   */
  public async updateDrinkMenu(payload) {
    try {
      Loggers.consoleLog('updateDrinkMenu', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      const data = {
        category: payload.drink[0].category,
        drinkName: payload.drink[0].drinkName,
        drinkPrice: payload.drink[0].drinkPrice
      }
      await this.drinkMenuRepo.update(entity, data)
      return entity
    } catch (error) {
      Loggers.consoleError('updateDrinkMenu', error)
      if (error instanceof DrinkMenuException) {
        throw error
      }
      throw new DrinkMenuException(ErrorCode.COMMON_MENU_EDIT.msg, ErrorCode.COMMON_MENU_EDIT.code)
    }
  }

  /**
   * Delete Course profile
   * @param payload
   * @returns
   */
  public async deleteDrinkMenu(payload) {
    try {
      Loggers.consoleLog('deleteDrinkMenu', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.drinkMenuRepo.softDelete({ _id: id })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteDrinkMenu', error)
      if (error instanceof DrinkMenuException) {
        throw error
      }
      throw new DrinkMenuException(ErrorCode.COMMON_MENU_DELETE.msg, ErrorCode.COMMON_MENU_DELETE.code)
    }
  }
}
