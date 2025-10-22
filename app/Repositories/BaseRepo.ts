import { Model } from '@ioc:Mongoose'
import EmployeeException from 'App/Exceptions/EmployeeException'
import ErrorCode from 'App/Exceptions/ErrorCode'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _forOwn from 'lodash/forOwn'
import _isEmpty from 'lodash/isEmpty'
import _eq from 'lodash/eq'
import _forEach from 'lodash/forEach'
import _clone from 'lodash/clone'
import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
import { PaginatePayload, PaginateResultQuery } from 'App/TypeMap/InterfaceCommon'
import ObjectIdException from 'App/Exceptions/ObjectIdException'
import AppException from 'App/Exceptions/AppException'
import mongoose from 'mongoose'

class BaseRepo {
  public model: Model<any>

  public setModel(model) {
    this.model = model
  }
  public getModel() {
    return this.model
  }

  private addSoftDeleteCondition(conditions: any) {
    _merge(conditions, { $or: [{ isDeleted: { $exists: false } }, { isDeleted: false }] })
    _merge(conditions, { $or: [{ deletedAt: { $exists: false } }, { deletedAt: { $eq: null } }] })
    return conditions
  }

  /**
   * find record with id
   * @param objectID id
   * @returns record data
   */
  public findById(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ObjectIdException()
    }
    return this.first({ _id: id })
  }

  /**
   * find record with id (with deleted)
   * @param objectID id
   * @returns record data
   */
  public findByIdWithDeleted(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ObjectIdException()
    }
    return this.model.findById(id).exec()
  }

  public firstWithDeleted(conditions, select: any = {}) {
    return this.model.findOne(conditions).select(select).exec()
  }

  public first(conditions, select: any = {}) {
    return this.model.findOne(this.addSoftDeleteCondition(conditions)).select(select).exec()
  }
  public aggregate(conditions) {
    return this.model.aggregate(this.addSoftDeleteCondition(conditions)).exec()
  }
  public async firstOrFail(conditions = {}) {
    const entity = await this.first(this.addSoftDeleteCondition(conditions))
    if (entity) {
      return entity
    }
    throw new AppException('object not found', 'OBJECT_NOT_FOUND')
  }

  /**
   * insert a new document
   * @param attributes
   * @returns
   */
  public async insert(attributes, session?: any) {
    const entity = new this.model(attributes)
    await entity.save({ session: session })
    return entity
  }

  /**
   *
   * @param entity
   * @param attributes
   */
  public async update(entity, attributes, session?: any) {
    _forOwn(attributes, function (value, key) {
      entity.set(key, value)
    })
    await entity.save({ session: session })
  }
  /**
   *
   * @param entity
   * @param attributes
   */
  public async updateMany(filter, attributes) {
    return this.model.updateMany(filter, attributes)
  }

  public findOneAndUpdate(conditions, attributes, options?) {
    return this.model.findOneAndUpdate(this.addSoftDeleteCondition(conditions), attributes, options)
  }

  public insertMany(attributes) {
    return this.model.insertMany(attributes)
  }

  public upsert(attributes, session?: any) {
    if (!attributes._id) {
      return this.insert(attributes)
    } else {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      const { _id, ...newAttributes } = attributes
      const options: any = {}
      if (session) {
        options.session = session
      }
      return this.findOneAndUpdate({ _id: _id }, newAttributes, options)
    }
  }
  /**
   * create can create one or many. create on = insert
   * create one : attributes = document object
   * create many : attributes = {document, document}
   * @param attributes
   * @returns
   */
  public async create(attributes, session?: any) {
    const options: any = {}
    if (session) {
      options.session = session
    }
    return await this.model.create(attributes, options)
  }

  /**
   * isUnique function check the field is unique.
   * @param object condition
   * @param string id
   * @returns boolean
   * example : check email is unique.
   * condition is {email : 'abc@gmail.com'}
   * id : if exits id, It will check for update else The id is null , It will check for insert
   */
  public async isUnique(condition: object, id?: string) {
    try {
      const entity = await this.first(condition)
      //Find not found so that field is not exist
      if (_isEmpty(entity)) {
        return false
      }
      //This is unique
      if (!id) {
        return true
      } else if (!_eq(id.toString(), entity._id.toString())) {
        // The entity is exist and it's is a differ
        return true
      }
    } catch (error) {
      throw new EmployeeException(ErrorCode.EXECUTE_QUERY_ERROR.msg, ErrorCode.EXECUTE_QUERY_ERROR.code)
    }
    return false
  }

  /**
   * Remove data with conditions
   * @param conditions
   * @returns
   */
  public async remove(conditions, session?: any) {
    return await this.model.deleteMany(conditions).session(session)
  }

  public async startSession() {
    return await this.model.startSession()
  }

  public async find(condition: object, paging?: PaginatePayload, field?: any, sort?: any) {
    let query = this.model.find(this.addSoftDeleteCondition(condition), field)
    if (sort) {
      query.sort(sort)
    }
    if (paging) {
      Helper.addPagingIntoQuery(query, paging)
    }
    return await query.exec()
  }

  public async findOr(condition: object, paging?: PaginatePayload, field?: any, sort?: any) {
    let query = this.model.find(condition, field)
    if (sort) {
      query.sort(sort)
    }
    if (paging) {
      Helper.addPagingIntoQuery(query, paging)
    }
    return await query.exec()
  }

  public async count(condition) {
    return this.model.count(this.addSoftDeleteCondition(condition)).exec()
  }

  public async distinct(field: any, condition: object, options?: any) {
    return this.model.distinct(field, condition, options).exec()
  }

  public async paginate(condition, paging: PaginatePayload, sort?: any): Promise<PaginateResultQuery> {
    let query = this.model.find(condition)
    if (sort) {
      query.sort(sort)
    }
    if (!paging.all) {
      Helper.addPagingIntoQuery(query, paging)
    }

    const data = await query.exec()
    const total = await this.model.count(condition).exec()

    return {
      data: data,
      paginate: {
        total: total,
        page: paging.page,
        limit: paging.limit,
        lastPage: Math.ceil(total / paging.limit)
      },
      other: {}
    }
  }

  public async paginateAggregate(conditionPayload, paging: PaginatePayload): Promise<PaginateResultQuery> {
    const condition: any = this.addSoftDeleteCondition(conditionPayload)
    const conditionClone = [...condition] // create TRUE copy

    if (!paging.all) {
      const page = Helper.getParams4Paging(paging)
      condition.push({ $limit: page.offset + page.limit }, { $skip: page.offset })
    }
    let data = await this.model.aggregate(condition).exec()

    conditionClone.push({ $count: 'Total' })
    const total = await this.model.aggregate(conditionClone).exec()
    return {
      data: data,
      paginate: {
        total: total[0]?.Total,
        page: paging.page,
        limit: paging.limit,
        lastPage: Math.ceil(total[0]?.Total / paging.limit)
      },
      other: {}
    }
  }
  /**
   * makeFilterCondition
   * @param input
   * @returns
   */
  public makeFilterCondition(input: object) {
    const myself = this
    const result: object = {}
    if (_isEmpty(input)) {
      return input
    }
    for (const key in input) {
      if (_isEmpty(input[key])) {
        continue
      }
      let value = input[key]
      let regexList: any = []
      let keywords = value.toString().split(' ')
      _forEach(keywords, function (text) {
        regexList.push(myself.makeRegex(text))
      })
      const regexPattern = { $in: regexList }
      result[key] = regexPattern
    }
    return result
  }

  /**
   * makePagingPayload
   * @param input
   * @returns
   */
  public makePagingPayload(paging: object) {
    return {
      page: parseInt(_get(paging, 'page', Config.get('constant.pagination.PAGE'))),
      limit: parseInt(_get(paging, 'limit', Config.get('constant.pagination.LIMIT'))),
      all: _get(paging, 'all', Config.get('constant.pagination.ALL'))
    }
  }

  /**
   * makeRegex
   * @param value
   * @param flags
   * @param enableStartWildcard
   * @param enableEndWildcard
   * @returns
   */
  public makeRegex(
    value: string = '',
    flags: string = 'i',
    enableStartWildcard: boolean = true,
    enableEndWildcard: boolean = true
  ) {
    if (_isEmpty(value)) {
      return false
    }
    value = value.toString().trim()
    if (enableStartWildcard !== true) {
      value = '^' + value
    }
    if (enableEndWildcard !== true) {
      value += '$'
    }
    return new RegExp(`${value}`, `${flags}`)
  }

  /**
   * Update one
   * @param conditions
   * @param setValue
   * @returns
   */
  public async updateOne(conditions: any, setValue: any, session?: any) {
    return await this.model.updateOne(this.addSoftDeleteCondition(conditions), setValue).session(session)
  }

  private conditionWithDeleted(condition: object) {
    return [
      {
        $match: {
          $and: [{ _id: { $ne: null } }, condition]
        }
      }
    ]
  }

  public async findWithDeleted(condition: object, paging?: any, field?: any) {
    const aggregate: any = this.conditionWithDeleted(condition)
    if (field) {
      aggregate.push({ $project: field })
    }
    if (paging) {
      let { page, limit } = paging
      let pageCustom = _clone(page)
      pageCustom = (pageCustom ? pageCustom - 1 : 0) * limit
      aggregate.push({ $skip: pageCustom }, { $limit: limit })
    }
    return await this.model.aggregate(aggregate)
  }
}
export default BaseRepo
