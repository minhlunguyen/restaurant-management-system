'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class ReservationListRequest {
  public keyword: any
  public beginCreatedAt: Date
  public endCreatedAt: Date
  public order: string
  public orderBy: string
  public orderStatus: string
  public paymentMethod: string
  public searchOption: boolean
  public role: string
  public date: Date
  public time: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.keyword = _get(params, 'keyword', '')
    this.beginCreatedAt = _get(params, 'beginCreatedAt', '')
    this.endCreatedAt = _get(params, 'endCreatedAt', '')
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', 'visitingDate')
    this.orderStatus = _get(params, 'orderStatus', '')
    this.paymentMethod = _get(params, 'paymentMethod', '')
    this.searchOption = _get(params, 'searchOption', false)
    this.role = _get(request, 'userInfo.role')
    this.date = _get(params, 'date', '')
    this.time = _get(params, 'time', '')
  }
}
