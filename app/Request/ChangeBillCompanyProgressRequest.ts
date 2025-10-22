'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
export class ChangeBillCompanyProgressRequest {
  public companyId: string
  public monthBill: string
  public totalUsageAmount: number

  constructor(request: RequestContract) {
    const params = request.all()
    this.companyId = _get(params, 'companyId', null)
    this.monthBill = _get(params, 'monthBill', null)
    this.totalUsageAmount = _get(params, 'totalUsageAmount', null)
  }
}
