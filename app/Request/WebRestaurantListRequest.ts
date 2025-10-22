'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class WebRestaurantListRequest {
  public order: string
  public orderBy: any
  public area: any
  public dateClient: Date

  constructor(request: RequestContract) {
    const params = request.all()
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', ['evaluationPoint', 'createdAt'])
    this.area = _get(params, 'area', null)
    this.dateClient = _get(params, 'dateClient', null)
  }
}
