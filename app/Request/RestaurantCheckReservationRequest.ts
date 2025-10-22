'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class RestaurantCheckReservationRequest {
  public restaurantId: string
  public numberOfVisitors: number
  public seatType: string
  public seatId: string
  public visitingTime: string
  public visitingDate: string
  public courseId: string
  public purpose: string
  public paymentMethod: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.restaurantId = _get(params, 'restaurantId', '')
    this.numberOfVisitors = _get(params, 'numberOfVisitors', null)
    this.seatType = _get(params, 'seatType', '')
    this.seatId = _get(params, 'seatId', '')
    this.visitingTime = _get(params, 'visitingTime', '')
    this.visitingDate = _get(params, 'visitingDate', '')
    this.courseId = _get(params, 'courseId', '')
    this.purpose = _get(params, 'purpose', '')
    this.paymentMethod = _get(params, 'paymentMethod', '')
  }
}
