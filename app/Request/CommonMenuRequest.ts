'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class CommonMenuRequest {
  public id: string
  public common: any
  public restaurantId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.common = _get(params, 'common', '')
    this.restaurantId = _get(params, 'restaurantId', null)
  }
}
