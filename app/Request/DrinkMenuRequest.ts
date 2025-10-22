'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class DrinkMenuRequest {
  public id: string
  public drink: any
  public restaurantId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.drink = _get(params, 'drink', '')
    this.restaurantId = _get(params, 'restaurantId', null)
  }
}
