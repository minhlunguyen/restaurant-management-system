'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class ConfirmPaymentListRequest {
  public beginDate: Date
  public endDate: Date
  public order: string
  public orderBy: string
  public role: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.beginDate = _get(params, 'beginDate', '')
    this.endDate = _get(params, 'endDate', '')
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', 'createdAt')
    this.role = _get(request, 'userInfo.role')
  }
}
