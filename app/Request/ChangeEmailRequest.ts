'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
export class ChangeEmailRequest {
  public email: string
  public role: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.email = _get(params, 'email', '').toLowerCase()
    this.role = _get(params, 'role', null)
  }
}
