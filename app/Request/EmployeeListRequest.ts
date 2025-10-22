'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class EmployeeListRequest {
  public keyword: any
  public beginCreatedAt: Date
  public endCreatedAt: Date
  public order: string
  public orderBy: string
  public companyId: object

  constructor(request: RequestContract) {
    const params = request.all()
    this.keyword = _get(params, 'keyword', '')
    this.beginCreatedAt = _get(params, 'beginCreatedAt', '')
    this.endCreatedAt = _get(params, 'endCreatedAt', '')
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', 'createdAt')
    this.companyId = _get(request, 'companyInfo._id', null)
  }
}
