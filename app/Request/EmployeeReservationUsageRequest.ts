'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class EmployeeReservationUsageRequest {
  public employeeId: object
  public role: string

  constructor(request: RequestContract) {
    this.employeeId = _get(request, 'userInfo._id', null)
    this.role = _get(request, 'userInfo.role')
  }
}
