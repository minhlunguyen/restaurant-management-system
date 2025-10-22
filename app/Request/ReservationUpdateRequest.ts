'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class ReservationUpdateRequest {
  public id: string
  public visitingDate: Date
  public visitingTime: string
  public numberOfVisitors: number
  public seatType: string
  public menu: string
  public purpose: string
  public paymentMethod: string
  public purposeMeal: string
  public ownParticipants: string
  public nameOtherCompany: string
  public otherParticipants: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.visitingDate = _get(params, 'visitingDate', null)
    this.visitingTime = _get(params, 'visitingTime', '')
    this.numberOfVisitors = _get(params, 'numberOfVisitors', null)
    this.seatType = _get(params, 'seatType', '')
    this.menu = _get(params, 'menu', null)
    this.purpose = _get(params, 'purpose', '')
    this.paymentMethod = _get(params, 'paymentMethod', '')
    this.purposeMeal = _get(params, 'purposeMeal', '')
    this.ownParticipants = _get(params, 'ownParticipants', '')
    this.nameOtherCompany = _get(params, 'nameOtherCompany', '')
    this.otherParticipants = _get(params, 'otherParticipants', '')
  }
}
