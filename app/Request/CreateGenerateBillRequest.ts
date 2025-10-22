'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class CreateGenerateBillRequest {
  public beginDate: Date
  public endDate: Date

  constructor(request: RequestContract) {
    const params = request.all()
    this.beginDate = _get(params, 'beginDate', '')
    this.endDate = _get(params, 'endDate', '')
  }
}
