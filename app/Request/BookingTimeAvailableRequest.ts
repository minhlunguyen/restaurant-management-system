'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class BookingTimeAvailableRequest {
  public date: string
  public dateUTC: string
  public employeeId: object

  constructor(request: RequestContract) {
    const params = request.all()
    this.date = _get(params, 'date', '')
    this.dateUTC = _get(params, 'dateUTC', '')
    this.employeeId = _get(request, 'userInfo._id', null)
  }
}
