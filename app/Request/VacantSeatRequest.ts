'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
import Config from '@ioc:Adonis/Core/Config'

export class VacantSeatRequest {
  public id: string
  public seatName: string
  public type: string
  public restaurantId: string
  public numberOfPeopleAccepted: number
  public receptionStartTime: string
  public receptionEndTime: string
  public designatedCourse: string
  public timeLimit: number
  public seatImage: string
  public isDeleted: boolean

  constructor(request: RequestContract) {
    const params = request.all()
    this.type = _get(params, 'type', '')
    this.numberOfPeopleAccepted = _get(params, 'numberOfPeopleAccepted', null)
    this.seatName = _get(params, 'seatName', '')
    this.seatImage = _get(params, 'seatImage', '')
    this.receptionStartTime = _get(params, 'receptionStartTime', '')
    this.receptionEndTime = _get(params, 'receptionEndTime', '')
    this.designatedCourse = _get(params, 'designatedCourse', null)
    this.timeLimit = _get(params, 'timeLimit', Config.get('constant.VACANT_SEAT.TIME_LIMIT'))
    this.restaurantId = _get(params, 'restaurantId', null)
    this.isDeleted = false
  }
}
