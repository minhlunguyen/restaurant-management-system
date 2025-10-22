'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import { ROLE_USER } from 'Config/constant'
import _get from 'lodash/get'

export class RestaurantUpdateClosingDayRequest {
  public id: string
  public closingDays: any
  public restaurantId: string
  public role: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.closingDays = _get(params, 'closingDays', [])
    this.restaurantId = _get(params, 'restaurantId', null)
    this.role = _get(request, 'userInfo.role', null)

    if (ROLE_USER.RESTAURANT === this.role) {
      this.restaurantId = _get(request, 'restaurantInfo_id', null)
    }
  }
}
