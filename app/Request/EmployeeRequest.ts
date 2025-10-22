'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class EmployeeRequest {
  public firstName: string
  public lastName: string
  public email: string
  public employeeId: string
  public employeeStatus: string
  public gender: string
  public dayOfBirth: Date
  public phone: string
  public location: string
  public companyId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.firstName = _get(params, 'firstName', null)
    this.lastName = _get(params, 'lastName', null)
    this.email = _get(params, 'email', '').toLowerCase()
    this.gender = _get(params, 'gender', null)
    this.dayOfBirth = _get(params, 'dayOfBirth', null)
    this.phone = _get(params, 'phone', null)
    this.employeeStatus = _get(params, 'employeeStatus', null)
    this.employeeId = _get(params, 'employeeId', null)
    this.location = _get(params, 'location', null)
    this.companyId = _get(request, 'companyInfo._id', null)
  }
}
