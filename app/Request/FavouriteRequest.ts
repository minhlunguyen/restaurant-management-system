'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class FavouriteRequest {
  public id: string
  public employeeId: string
  public restaurantId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.employeeId = _get(params, 'employeeId', null)
    this.restaurantId = _get(params, 'restaurantId', null)
  }
}
