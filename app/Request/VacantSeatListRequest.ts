'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class VacantSeatListRequest {
  public keyword: any
  public order: string
  public orderBy: string
  public objectParamsStr: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.keyword = _get(params, 'keyword', '')
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', 'createdAt')
    this.objectParamsStr = _get(params, 'objectParams', null)
  }
}
