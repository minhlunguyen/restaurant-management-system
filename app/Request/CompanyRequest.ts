'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class CompanyRequest {
  public id: string
  public companyName: string
  public companyHp: string
  public presidentName: string
  public companyOperator: string
  public companyOperatorEmail: string
  public billManager: string
  public memo: string
  public numberOfEmployees: number
  public industry: any
  public headOffice: string
  public tabPaymentMethod: boolean

  constructor(request: RequestContract) {
    const params = request.all()
    this.companyName = _get(params, 'companyName', '')
    this.companyHp = _get(params, 'companyHp', '')
    this.presidentName = _get(params, 'presidentName', '')
    this.companyOperator = _get(params, 'companyOperator', '')
    this.companyOperatorEmail = _get(params, 'companyOperatorEmail', '')
    this.billManager = _get(params, 'billManager', '')
    this.memo = _get(params, 'memo', '')
    this.numberOfEmployees = _get(params, 'numberOfEmployees', '')
    this.industry = _get(params, 'industry', [])
    this.headOffice = _get(params, 'headOffice', '')
    this.tabPaymentMethod = _get(params, 'tabPaymentMethod', false)
  }
}
