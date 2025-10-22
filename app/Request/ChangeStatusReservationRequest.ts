'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
export class ChangeStatusReservationRequest {
  public status: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.status = _get(params, 'status', '')
  }
}
