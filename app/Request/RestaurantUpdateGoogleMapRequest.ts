'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import { ROLE_USER } from 'Config/constant'
import _get from 'lodash/get'

export class RestaurantUpdateGoogleMapRequest {
  public lat: any
  public lng: string
  public role: string
  public restaurantId: string

  constructor(request: RequestContract, paramsUrl: Record<string, any>) {
    const params = request.all()
    this.lat = _get(params, 'lat', [])
    this.lng = _get(params, 'lng', null)
    this.restaurantId = _get(paramsUrl, 'id', null)
    this.role = _get(request, 'userInfo.role', null)

    if (ROLE_USER.RESTAURANT === this.role) {
      this.restaurantId = _get(request, 'restaurantInfo._id', null)
    }
  }
}
