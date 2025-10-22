'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class SearchRestaurantRequest {
  public purpose: any
  public area: any
  public date: string
  public dateUTC: string
  public time: string
  public numberOfPeople: number
  public page: number
  public limit: number
  public employeeId: object

  constructor(request: RequestContract) {
    const params = request.all()
    this.purpose = _get(params, 'purpose', [])
    this.area = _get(params, 'area', [])
    this.date = _get(params, 'date', '')
    this.dateUTC = _get(params, 'dateUTC', '')
    this.time = _get(params, 'time', '')
    this.numberOfPeople = _get(params, 'numberOfPeople')
    this.page = _get(params, 'page')
    this.limit = _get(params, 'limit')
    this.employeeId = _get(request, 'userInfo._id', null)
  }
}
