import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import _isNil from 'lodash/isNil'
import _merge from 'lodash/merge'
import _map from 'lodash/map'
import _find from 'lodash/find'
import _isArray from 'lodash/isArray'
import _forEach from 'lodash/forEach'
import _isBoolean from 'lodash/isBoolean'
import CompanyRepo from 'App/Repositories/CompanyRepo'
import RestaurantClosingDayRepo from 'App/Repositories/ReservationRepo'
import OpenHoursRepo from 'App/Repositories/OpenHoursRepo'
import Helper from 'App/Lib/Common/Helper'
import { ROLE_USER } from 'Config/constant'
import mongoose from 'mongoose'
import { DISPLAY_FULLDAY_OF_WEEK } from 'Config/constant'

@inject(['App/Repositories/CompanyRepo', 'App/Repositories/RestaurantClosingDayRepo', 'App/Repositories/OpenHoursRepo'])
export default class CommonService {
  constructor(
    protected companyRepo: CompanyRepo,
    protected restaurantClosingDayRepo: RestaurantClosingDayRepo,
    protected openHoursRepo: OpenHoursRepo
  ) {
    this.companyRepo = companyRepo
    this.restaurantClosingDayRepo = restaurantClosingDayRepo
    this.openHoursRepo = openHoursRepo
  }
  /**
   * Get relationship date with order item
   * @param reservationObject
   * @param getRelation
   * @returns
   */
  public async getRelation(restaurantObject: any, getRelation?: Object, getFields?: any, getRole?: string) {
    let relatedObjectId: any

    // Prepare conditions
    if (_isArray(restaurantObject)) {
      relatedObjectId = {
        companyId: _map(restaurantObject, 'companyId'),
        restaurantId: _map(restaurantObject, '_id')
      }
    } else {
      restaurantObject = Helper.isJsonString(restaurantObject)
        ? JSON.parse(restaurantObject)
        : restaurantObject.toJSON()
      relatedObjectId = {
        companyId: [restaurantObject.companyId],
        restaurantId: [restaurantObject._id]
      }
    }

    const relationData: any = {}
    let { companyId, restaurantId } = relatedObjectId

    if (_isEmpty(getRelation)) {
      return relationData
    }

    if (_get(getRelation, 'company', false) && !_isEmpty(companyId)) {
      let companyFields = { companyName: 1, tabPaymentMethod: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.company)) {
        companyFields = getFields.company
      }
      _map(companyId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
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

    if (_get(getRelation, 'closingDays', false) && !_isEmpty(restaurantId)) {
      let closingDayFields = { restaurantId: 1, singleDate: 1, rangeDate: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.closingDays)) {
        closingDayFields = getFields.closingDays
      }
      _map(restaurantId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      if (!_isEmpty(getRole) && getRole !== ROLE_USER.EMPLOYEE) {
        relationData.closingDayInfo = await this.restaurantClosingDayRepo.findWithDeleted(
          { restaurantId: { $in: restaurantId } },
          undefined,
          closingDayFields
        )
      } else {
        relationData.closingDayInfo = await this.restaurantClosingDayRepo.find(
          { restaurantId: { $in: restaurantId } },
          undefined,
          closingDayFields
        )
      }
    }

    if (_get(getRelation, 'openHours', false) && !_isEmpty(restaurantId)) {
      let openHoursFields = {}
      if (!_isEmpty(getFields) && !_isEmpty(getFields.openHours)) {
        openHoursFields = getFields.openHours
      }
      _map(restaurantId, function (value) {
        return new mongoose.Types.ObjectId(value)
      })
      relationData.openHoursInfo = await this.openHoursRepo.find(
        { restaurantId: { $in: restaurantId } },
        undefined,
        openHoursFields
      )
    }
    return relationData
  }
  /**
   * Get relationship
   * @param reservationObject
   * @returns
   */
  public async mergeRelatedInfo(restaurantObject: any, relationData: any) {
    const listDataAfterMerged: Array<JSON> = []
    let restaurantObjectList = Helper.parseToJson(restaurantObject)
    if (!_isArray(restaurantObjectList)) restaurantObjectList = [restaurantObjectList]

    _forEach(restaurantObjectList, function (restaurantObject) {
      // Find Company
      let findCompanyInfo: any = _find(relationData.companyInfo, {
        _id: new mongoose.Types.ObjectId(restaurantObject.companyId)
      })

      if (!_isEmpty(findCompanyInfo)) {
        _merge(restaurantObject, { companyInfo: findCompanyInfo })
      }

      // Find ClosingDay
      let findClosingDayInfo: any = _find(relationData.closingDayInfo, {
        restaurantId: new mongoose.Types.ObjectId(restaurantObject._id)
      })

      if (!_isEmpty(findClosingDayInfo)) {
        _merge(restaurantObject, { closingDayInfo: findClosingDayInfo })
        _merge(restaurantObject, { closingDays: findClosingDayInfo?.rangeDate })
      }

      // Find Open Hours
      let findOpenHours: any = _find(relationData.openHoursInfo, {
        restaurantId: new mongoose.Types.ObjectId(restaurantObject._id)
      })

      if (!_isEmpty(findOpenHours)) {
        _merge(restaurantObject, { openHours: findOpenHours })
      }

      listDataAfterMerged.push(restaurantObject)
    })

    return listDataAfterMerged
  }

  /**
   * Group open hours with day of week
   * @param openHours
   * @returns
   */
  public groupOpenHours(openHours: JSON) {
    const group: object = {}
    _forEach(DISPLAY_FULLDAY_OF_WEEK, function (value) {
      if (!_isNil(openHours[value]) && _isBoolean(openHours[value])) {
        group[value] = {}
        _merge(group[value], {
          open: openHours[value],
          startTime: openHours[`${value}StartTime`],
          endTime: openHours[`${value}EndTime`]
        })
      }
    })
    return group
  }
}
