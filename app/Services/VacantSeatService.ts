import VacantSeatRepo from 'App/Repositories/VacantSeatRepo'
import { inject } from '@adonisjs/fold'
import _isEmpty from 'lodash/isEmpty'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import ErrorCode from 'App/Exceptions/ErrorCode'
import VacantSeatException from 'App/Exceptions/VacantSeatException'
import Helper from 'App/Lib/Common/Helper'
import Loggers from 'App/Lib/Utils/Loggers'
import { ROLE_USER } from 'Config/constant'

@inject(['App/Repositories/VacantSeatRepo'])
export default class VacantSeatService {
  constructor(protected vacantSeatRepo: VacantSeatRepo) {
    this.vacantSeatRepo = vacantSeatRepo
  }

  /**
   * Create new user
   * @param payload
   * @returns
   */
  public async createVacantSeat(payload, filter) {
    try {
      Loggers.consoleLog('create VacantSeat', payload, filter)
      const { restaurantId, role } = filter
      if (role === ROLE_USER.RESTAURANT) {
        payload.restaurantId = restaurantId
      }
      if (!payload.restaurantId) {
        throw new VacantSeatException()
      }
      const row = await this.vacantSeatRepo.insert(payload)
      return row
    } catch (error) {
      Loggers.consoleError('create VacantSeat error', error)
      throw new VacantSeatException(ErrorCode.VACANT_SEAT_ADD.msg, ErrorCode.VACANT_SEAT_ADD.code)
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('VacantSeat >>> getById', id)
      const entity = await this.vacantSeatRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new VacantSeatException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('VacantSeat >>> getById', error)
      throw error
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listVacantSeats(filter: any, paging: object) {
    Loggers.consoleLog('listVacantSeats', filter)
    let { keyword, order, orderBy, restaurantId, isDeleted, objectParamsStr, role } = filter
    const condition: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}
    const objectParams = objectParamsStr ? JSON.parse(objectParamsStr) : {}
    if (!restaurantId && role === ROLE_USER.ADMIN && !_isNil(objectParams?.restaurantId)) {
      restaurantId = objectParams?.restaurantId
    }
    try {
      const pageObj = this.vacantSeatRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }
      _merge(condition, { restaurantId: restaurantId })
      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.vacantSeatRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }]
      }
      if (!_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionKeyword)
      }
      if (isDeleted) {
        _merge(condition, { isDeleted: true })
      }

      return await this.vacantSeatRepo.paginate(condition, pageObj, sort)
    } catch (error) {
      Loggers.consoleError('listVacantSeats', error)
      throw new VacantSeatException()
    }
  }

  /**
   * Update VacantSeat
   * @param payload
   * @returns
   */
  public async updateVacantSeat(payload) {
    try {
      Loggers.consoleLog('updateVacantSeat', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.vacantSeatRepo.update(entity, payload)
      return entity
    } catch (error) {
      Loggers.consoleError('updateVacantSeat', error)
      if (error instanceof VacantSeatException) {
        throw error
      }
      throw new VacantSeatException(ErrorCode.VACANT_SEAT_EDIT.msg, ErrorCode.VACANT_SEAT_EDIT.code)
    }
  }

  public async getAvailableVacantForOrder(payload) {
    try {
      Loggers.consoleLog('VacantSeat >>> getAvailableVacantForOrder', payload)
      const { restaurantId, numberOfPeopleAccepted, receptionStartTime, type } = payload
      const condition: any = {}
      const conditionType: any = {}
      const conditionNumberOfPeopleAccepted: any = {}
      const conditionReceptionStartTime: any = {}
      _merge(condition, { restaurantId: restaurantId })
      // Type condition
      if (!_isEmpty(type)) {
        const typeRegex = this.vacantSeatRepo.makeRegex(type)
        conditionType['$and'] = [{ type: typeRegex }]
      }
      // Type numberOfPeopleAccepted
      if (!_isNil(numberOfPeopleAccepted)) {
        conditionNumberOfPeopleAccepted['numberOfPeopleAccepted'] = { $gte: numberOfPeopleAccepted }
      }
      // Type receptionStartTime
      if (!_isEmpty(receptionStartTime)) {
        conditionReceptionStartTime['$and'] = [{ receptionStartTime: { $lte: receptionStartTime } }]
      }

      condition['$and'] = []
      condition['$and'].push(conditionType)
      condition['$and'].push(conditionNumberOfPeopleAccepted)
      condition['$and'].push(conditionReceptionStartTime)

      const select: any = ['numberOfPeopleAccepted', 'receptionStartTime', 'restaurantId', 'type', 'timeLimit']
      const entity = await this.vacantSeatRepo.first(condition, select)
      if (_isEmpty(entity)) {
        throw new VacantSeatException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('VacantSeat >>> getAvailableVacantForOrder', error)
      throw error
    }
  }

  /**
   * Delete vacant seat
   * @param payload
   * @returns
   */
  public async deleteVacantSeat(payload) {
    try {
      Loggers.consoleLog('deleteVacantSeat', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id } = payload
      const entity = await this.getById(id)

      await this.vacantSeatRepo.remove({ _id: id })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteVacantSeat', error)
      if (error instanceof VacantSeatException) {
        throw error
      }
      throw new VacantSeatException(ErrorCode.VACANT_SEAT_DELETE.msg, ErrorCode.VACANT_SEAT_DELETE.code)
    }
  }
}
