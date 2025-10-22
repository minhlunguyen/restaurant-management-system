'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import Config from '@ioc:Adonis/Core/Config'
import _get from 'lodash/get'

export class UserRequest {
  public role: string
  public name: string
  public email: string
  public password: string
  public status: string
  public invite_id: string
  public deleted_at: Date

  constructor(request: RequestContract) {
    const params = request.all()
    this.role = _get(params, 'role', '')
    this.name = _get(params, 'name', '')
    this.email = _get(params, 'email', '')
    this.password = _get(params, 'password', '')
    this.status = _get(params, 'status', Config.get('constant.employee.STATUS.INVITING'))
    this.invite_id = _get(params, 'invite_id', '')
    this.deleted_at = _get(params, 'deleted_at', null)
  }
}
