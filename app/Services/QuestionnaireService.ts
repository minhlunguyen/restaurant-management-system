import QuestionnaireRepo from 'App/Repositories/QuestionnaireRepo'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import _isArray from 'lodash/isArray'
import _merge from 'lodash/merge'
import _find from 'lodash/find'
import _map from 'lodash/map'
import ErrorCode from 'App/Exceptions/ErrorCode'
import QuestionnaireException from 'App/Exceptions/QuestionnaireException'
import Helper from 'App/Lib/Common/Helper'
import Loggers from 'App/Lib/Utils/Loggers'
import ReservationRepo from 'App/Repositories/ReservationRepo'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import EmployeeRepo from 'App/Repositories/EmployeeRepo'
import ReservationException from 'App/Exceptions/ReservationException'
import { RESERVATION_STATUS_JSON, ROLE_USER } from 'Config/constant'
import mongoose from 'mongoose'

@inject(['App/Repositories/QuestionnaireRepo'])
export default class QuestionnaireService {
  constructor(
    protected questionnaireRepo: QuestionnaireRepo,
    protected reservationRepo: ReservationRepo,
    protected restaurantRepo: RestaurantRepo,
    protected companyRepo: CompanyRepo,
    protected employeeRepo: EmployeeRepo
  ) {
    this.questionnaireRepo = questionnaireRepo
    this.reservationRepo = reservationRepo
    this.restaurantRepo = restaurantRepo
    this.companyRepo = companyRepo
    this.employeeRepo = employeeRepo
  }

  /**
   * Questionnaire check reservation
   * @param payload
   * @param getRelation
   * @param getFields
   * @param getRole
   * @returns
   */

  public async checkReservation(payload: any, getRelation?: Object, getFields?: any, getRole?: string) {
    const { reservationId, employeeId } = payload
    if (!mongoose.isValidObjectId(reservationId)) {
      throw new ReservationException(ErrorCode.RESERVATION_NOT_FOUND.msg, ErrorCode.RESERVATION_NOT_FOUND.code)
    }
    let entityReservation = await this.reservationRepo.first({
      _id: reservationId,
      employeeName: employeeId,
      orderStatus: RESERVATION_STATUS_JSON.Arrived
    })
    if (_isEmpty(entityReservation)) {
      throw new ReservationException(ErrorCode.RESERVATION_NOT_FOUND.msg, ErrorCode.RESERVATION_NOT_FOUND.code)
    }
    const isExistQuesionnaire = await this.checkExist({ reservationId: reservationId, employeeId: employeeId })
    if (!_isEmpty(isExistQuesionnaire)) {
      throw new QuestionnaireException(ErrorCode.QUESTIONNAIRE_EXIST.msg, ErrorCode.QUESTIONNAIRE_EXIST.code)
    }

    if (!_isEmpty(getRelation)) {
      const relationData = await this.getRelation(entityReservation, getRelation, getFields, getRole)
      entityReservation = await this.mergeRelatedInfo(entityReservation, relationData)
    }
    return entityReservation
  }

  /**
   * Create Questionnaire
   * @param payload
   * @returns
   */
  public async createQuestionnaire(payload) {
    try {
      Loggers.consoleLog('create Questionnaire', payload)
      return await this.questionnaireRepo.insert(payload)
    } catch (error) {
      Loggers.consoleError('create Questionnaire error', error)
      throw new QuestionnaireException(
        error.message || ErrorCode.QUESTIONNAIRE_ADD.msg,
        error.code || ErrorCode.QUESTIONNAIRE_ADD.code
      )
    }
  }

  /**
   * Get by ID
   * @param id
   * @param getRelation
   * @param getFields
   * @param getRole
   * @returns
   */
  public async getById(id, getRelation?: Object, getFields?: any, getRole?: string) {
    try {
      Loggers.consoleLog('Questionnaire >> getById', id)
      let entity = await this.questionnaireRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new QuestionnaireException()
      }
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(entity, getRelation, getFields, getRole)
        entity = await this.mergeRelatedInfo(entity, relationData)
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Questionnaire >> getById', error)
      throw error
    }
  }

  public async checkExist(payload) {
    try {
      Loggers.consoleLog('Questionnaire >> checkExist', payload)
      return await this.questionnaireRepo.first(payload)
    } catch (error) {
      Loggers.consoleError('Questionnaire >> checkExist', error)
      throw new QuestionnaireException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @returns
   * @param filter
   * @param paging
   * @param getRelation
   * @param getFields
   * @param getRole
   */
  public async listQuestionnaires(
    filter: any,
    paging: object,
    getRelation?: Object,
    getFields?: Object,
    getRole?: string
  ) {
    Loggers.consoleLog('listQuestionnaires', filter)
    let { keyword, beginCreatedAt, endCreatedAt, order, orderBy } = filter
    const condition: object = {}
    const conditionDate: object = {}
    const conditionKeyword: object = {}
    const sort: object = {}
    try {
      const pageObj = this.questionnaireRepo.makePagingPayload(paging)
      // sort
      const orderFormat = Helper.getOrderFormat(order)
      if (!_isEmpty(order) && !_isEmpty(orderBy)) {
        sort[orderBy] = orderFormat
      }

      // Date condition
      if (!_isEmpty(beginCreatedAt) || !_isEmpty(endCreatedAt)) {
        conditionDate['visitingDate'] = {}
        if (!_isEmpty(beginCreatedAt)) {
          _merge(conditionDate['visitingDate'], { $gte: Helper.getSystemTime(beginCreatedAt) })
        }
        if (!_isEmpty(endCreatedAt)) {
          _merge(conditionDate['visitingDate'], { $lte: Helper.getSystemTime(endCreatedAt) })
        }
      }

      // Keyword condition
      if (!_isEmpty(keyword)) {
        let keywordRegex = this.questionnaireRepo.makeRegex(keyword)
        conditionKeyword['$or'] = [{ name: keywordRegex }, { email: keywordRegex }]
      }

      if (!_isEmpty(conditionDate) || !_isEmpty(conditionKeyword)) {
        condition['$and'] = []
        condition['$and'].push(conditionDate, conditionKeyword)
      }

      const listQuestionnaires = await this.questionnaireRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listQuestionnaires.data, getRelation, getFields, getRole)
        for (let index = 0; index < listQuestionnaires.data.length; index++) {
          listQuestionnaires.data[index] = await this.mergeRelatedInfo(listQuestionnaires.data[index], relationData)
        }
      }
      return listQuestionnaires
    } catch (error) {
      Loggers.consoleError('listQuestionnaires', error)
      throw new QuestionnaireException()
    }
  }

  /**
   * Get relationship date with order item
   * @param reservationObject
   * @param getRelation
   * @param getFields
   * @param getRole
   * @returns
   */
  public async getRelation(reservationObject: any, getRelation?: Object, getFields?: any, getRole?: string) {
    let relatedObjectId: any

    // Prepare conditions
    if (_isArray(reservationObject)) {
      relatedObjectId = {
        employeeId: _map(reservationObject, 'employeeId'),
        reservationId: _map(reservationObject, 'reservationId'),
        companyId: _map(reservationObject, 'companyId'),
        restaurantId: _map(reservationObject, 'restaurantId')
      }
    } else {
      reservationObject = reservationObject.toJSON()
      relatedObjectId = {
        employeeId: [reservationObject.employeeId],
        reservationId: [reservationObject.reservationId],
        companyId: [reservationObject.companyId],
        restaurantId: [reservationObject.restaurantId]
      }
    }

    const relationData: any = {}
    const { restaurantId, employeeId, reservationId, companyId } = relatedObjectId

    if (_isEmpty(getRelation)) {
      return relationData
    }

    if (_get(getRelation, 'restaurant', false) && !_isEmpty(restaurantId)) {
      let restaurantFields = { name: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.restaurant)) {
        restaurantFields = getFields.restaurant
      }
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.restaurantInfo = await this.restaurantRepo.findWithDeleted(
          { _id: { $in: restaurantId } },
          undefined,
          restaurantFields
        )
      } else {
        relationData.restaurantInfo = await this.restaurantRepo.find(
          { _id: { $in: restaurantId } },
          undefined,
          restaurantFields
        )
      }
    }

    if (_get(getRelation, 'company', false) && !_isEmpty(companyId)) {
      let companyFields = { companyName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.company)) {
        companyFields = getFields.company
      }
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.companyInfo = await this.companyRepo.findWithDeleted(
          { _id: { $in: companyId } },
          undefined,
          companyFields
        )
      } else {
        relationData.companyInfo = await this.companyRepo.find({ _id: { $in: companyId } }, undefined, companyFields)
      }
    }

    if (_get(getRelation, 'employee', false) && !_isEmpty(employeeId)) {
      let employeeFields = { lastName: 1, firstName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.employee)) {
        employeeFields = getFields.employee
      }
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.employeeInfo = await this.employeeRepo.findWithDeleted(
          { _id: { $in: employeeId } },
          undefined,
          employeeFields
        )
      } else {
        relationData.employeeInfo = await this.employeeRepo.find(
          { _id: { $in: employeeId } },
          undefined,
          employeeFields
        )
      }
    }

    if (_get(getRelation, 'reservation', false) && !_isEmpty(reservationId)) {
      let reservationFields = { employeeName: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.reservation)) {
        reservationFields = getFields.reservation
      }
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.reservationInfo = await this.reservationRepo.findWithDeleted(
          { _id: { $in: reservationId } },
          undefined,
          reservationFields
        )
      } else {
        relationData.reservationInfo = await this.reservationRepo.find(
          { _id: { $in: reservationId } },
          undefined,
          reservationFields
        )
      }
    }
    return relationData
  }

  /**
   * Get relationship
   * @param reservationObject
   * @param relationData
   * @returns
   */
  public async mergeRelatedInfo(reservationObject: any, relationData: any) {
    reservationObject = Helper.isJsonString(reservationObject)
      ? JSON.parse(reservationObject)
      : reservationObject.toJSON()

    // Find Restaurant
    let findRestaurantInfo: any = _find(relationData.restaurantInfo, {
      _id: reservationObject.restaurantId
    })

    if (!_isEmpty(findRestaurantInfo)) {
      _merge(reservationObject, { restaurantInfo: findRestaurantInfo })
    }

    // Find Company
    let findCompanyInfo: any = _find(relationData.companyInfo, {
      _id: reservationObject.companyId
    })

    if (!_isEmpty(findCompanyInfo)) {
      _merge(reservationObject, { companyInfo: findCompanyInfo })
    }

    // Find Employee
    let findEmployeeInfo: any = _find(relationData.employeeInfo, {
      _id: reservationObject.employeeId
    })

    if (!_isEmpty(findEmployeeInfo)) {
      reservationObject.fullName = Helper.getFullNameCustomer(findEmployeeInfo)
      _merge(reservationObject, { employeeInfo: findEmployeeInfo })
    }

    // Find Reservation
    let findReservationInfo: any = _find(relationData.reservationInfo, {
      _id: reservationObject.reservationId
    })

    if (!_isEmpty(findReservationInfo)) {
      _merge(reservationObject, { reservationInfo: findReservationInfo })
    }

    return reservationObject
  }
}
