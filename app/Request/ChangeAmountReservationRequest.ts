'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
export class ChangeAmountReservationRequest {
  public usageAmount: number
  public numberOfVisitors: number

  constructor(request: RequestContract) {
    const params = request.all()
    this.usageAmount = _get(params, 'usageAmount', null)
    this.numberOfVisitors = _get(params, 'numberOfVisitors', null)
  }
}
