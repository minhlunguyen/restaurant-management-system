'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class SearchVacantSeatRequest {
  public date: string
  public dateUTC: string
  public time: string
  public numberOfPeople: number
  public restaurantId: string
  public employeeId: object

  constructor(request: RequestContract) {
    const params = request.all()
    this.date = _get(params, 'date', '')
    this.dateUTC = _get(params, 'dateUTC', '')
    this.time = _get(params, 'time', '')
    this.numberOfPeople = _get(params, 'numberOfPeople')
    this.restaurantId = _get(params, 'restaurantId')
    this.employeeId = _get(request, 'userInfo._id', null)
  }
}
