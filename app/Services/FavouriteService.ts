import FavouriteRepo from 'App/Repositories/FavouriteRepo'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _map from 'lodash/map'
import _find from 'lodash/find'
import _isArray from 'lodash/isArray'
import _isEmpty from 'lodash/isEmpty'
import _merge from 'lodash/merge'
import _omitBy from 'lodash/omitBy'
import _isNil from 'lodash/isNil'
import _filter from 'lodash/filter'
import ErrorCode from 'App/Exceptions/ErrorCode'
import FavouriteException from 'App/Exceptions/FavouriteException'
import Helper from 'App/Lib/Common/Helper'
import Loggers from 'App/Lib/Utils/Loggers'
import RestaurantRepo from 'App/Repositories/RestaurantRepo'

@inject(['App/Repositories/FavouriteRepo'])
export default class FavouriteService {
  constructor(protected favouriteRepo: FavouriteRepo, protected restaurantRepo: RestaurantRepo) {
    this.favouriteRepo = favouriteRepo
    this.restaurantRepo = restaurantRepo
  }

  /**
   * Create favorite
   * @param payload
   * @returns
   */
  public async createFavourite(payload) {
    try {
      Loggers.consoleLog('create Favourite', payload)
      const isExist = await this.checkExist(payload)
      if (!_isEmpty(isExist)) {
        throw new FavouriteException(ErrorCode.FAVOURITE_EXIST.msg, ErrorCode.FAVOURITE_EXIST.code)
      }
      return await this.favouriteRepo.insert(payload)
    } catch (error) {
      Loggers.consoleError('create Favourite error', error)
      throw new FavouriteException(
        error.message || ErrorCode.FAVOURITE_ADD.msg,
        error.code || ErrorCode.FAVOURITE_ADD.code
      )
    }
  }

  /**
   * Get by ID
   * @param id
   * @returns
   */
  public async getById(id) {
    try {
      Loggers.consoleLog('Favourite >> getById', id)
      const entity = await this.favouriteRepo.findById(id)
      if (_isEmpty(entity)) {
        throw new FavouriteException()
      }
      return entity
    } catch (error) {
      Loggers.consoleError('Favourite >> getById', error)
      throw error
    }
  }

  public async checkExist(payload) {
    try {
      Loggers.consoleLog('Favourite >> checkExist', payload)
      return await this.favouriteRepo.first(payload)
    } catch (error) {
      Loggers.consoleError('Favourite >> checkExist', error)
      throw new FavouriteException()
    }
  }

  /**
   * Find all data with conditions and pagination
   * @param conditions
   * @param pagination
   * @returns
   */
  public async listFavourites(filter: any, paging: object, getRelation?: Object, getFields?: Object) {
    Loggers.consoleLog('listFavourites', filter)
    const { employeeId } = filter
    const sort: object = {}

    try {
      const pageObj = this.favouriteRepo.makePagingPayload(paging)
      const condition = {
        employeeId: employeeId
      }
      const listFavourites = await this.favouriteRepo.paginate(condition, pageObj, sort)

      // Get relationship
      if (!_isEmpty(getRelation)) {
        const relationData = await this.getRelation(listFavourites.data, getRelation, getFields)
        for (let index = 0; index < listFavourites.data.length; index++) {
          listFavourites.data[index] = await this.mergeRelatedInfo(listFavourites.data[index], relationData)
        }
      }
      if (listFavourites.data) {
        listFavourites.data = await _filter(listFavourites.data, function (o) {
          return !_isEmpty(_get(o, 'restaurantInfo'))
        })
      }
      return listFavourites
    } catch (error) {
      Loggers.consoleError('listFavourites', error)
      throw new FavouriteException()
    }
  }

  /**
   * Get relationship date with order item
   * @param reservationObject
   * @param getRelation
   * @returns
   */
  public async getRelation(reservationObject: any, getRelation?: Object, getFields?: any) {
    let relatedObjectId: any

    // Prepare conditions
    if (_isArray(reservationObject)) {
      relatedObjectId = {
        restaurantId: _map(reservationObject, 'restaurantId')
      }
    } else {
      reservationObject = reservationObject.toJSON()
      relatedObjectId = {
        restaurantId: [reservationObject.restaurantId]
      }
    }

    const relationData: any = {}
    const { restaurantId } = relatedObjectId

    if (_isEmpty(getRelation)) {
      return relationData
    }

    if (_get(getRelation, 'restaurant', false) && !_isEmpty(restaurantId)) {
      let restaurantFields = { name: 1, isActivated: 1 }
      if (!_isEmpty(getFields) && !_isEmpty(getFields.restaurant)) {
        restaurantFields = getFields.restaurant
      }
      relationData.restaurantInfo = await this.restaurantRepo.find(
        { _id: { $in: restaurantId }, isActivated: true },
        undefined,
        restaurantFields
      )
    }
    return relationData
  }

  /**
   * Get relationship
   * @param reservationObject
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
      findRestaurantInfo = findRestaurantInfo.toJSON()
      _merge(reservationObject, { restaurantInfo: findRestaurantInfo })
    }
    return reservationObject
  }

  /**
   * Delete Favourite profile
   * @param payload
   * @returns
   */
  public async deleteFavourite(payload) {
    try {
      Loggers.consoleLog('deleteFavourite', payload)
      // Filter empty or null value
      payload = _omitBy(payload, _isNil)

      const { id, employeeId } = payload
      const entity = await this.favouriteRepo.first({ _id: id, employeeId: employeeId })
      if (_isEmpty(entity)) {
        throw new FavouriteException()
      }
      await this.favouriteRepo.remove({ _id: id })
      return entity
    } catch (error) {
      Loggers.consoleError('deleteFavourite', error)
      if (error instanceof FavouriteException) {
        throw error
      }
      throw new FavouriteException(ErrorCode.FAVOURITE_DELETE.msg, ErrorCode.FAVOURITE_DELETE.code)
    }
  }

  /**
   * Find all data with list arrRestaurantIds
   * @param arrRestaurantIds
   * @returns
   */
  public async listFavouritesByRestaurantIds(arrRestaurantIds: any, employeeId: any) {
    Loggers.consoleLog('listFavouritesByRestaurantIds >>> ', arrRestaurantIds)
    try {
      const listFavourites = await this.favouriteRepo.find({
        $and: [{ employeeId: employeeId }, { restaurantId: { $in: arrRestaurantIds } }]
      })
      return listFavourites
    } catch (error) {
      Loggers.consoleError('listFavouritesByRestaurantIds >>> error >>> ', error)
      throw new FavouriteException()
    }
  }
}
