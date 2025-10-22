'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class ChangeTabPaymentMethodRequest {
  public id: string
  public tabPaymentMethod: boolean

  constructor(request: RequestContract) {
    const params = request.all()
    this.tabPaymentMethod = _get(params, 'tabPaymentMethod', false)
  }
}
