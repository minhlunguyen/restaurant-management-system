'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class QuestionnaireRequest {
  public id: string
  public reservationId: string
  public employeeId: string
  public restaurantId: string
  public companyId: string
  public recommendation: number
  public atmosphere: number
  public privacy: number
  public staffManners: number
  public staffAttentiveness: number
  public foodQuantity: number
  public foodLevel: number
  public mainGuestAge: number
  public understandingGuestLevel: number
  public meetingFrequency: number
  public rating: number
  public feedback: string
  public visitingDate: Date

  constructor(request: RequestContract) {
    const params = request.all()
    this.reservationId = _get(params, 'reservationId', '')
    this.employeeId = _get(params, 'employeeId', '')
    this.restaurantId = _get(params, 'restaurantId', '')
    this.companyId = _get(params, 'companyId', '')
    this.recommendation = _get(params, 'recommendation', null)
    this.atmosphere = _get(params, 'atmosphere', null)
    this.privacy = _get(params, 'privacy', null)
    this.staffManners = _get(params, 'staffManners', null)
    this.staffAttentiveness = _get(params, 'staffAttentiveness', null)
    this.foodQuantity = _get(params, 'foodQuantity', null)
    this.foodLevel = _get(params, 'foodLevel', null)
    this.mainGuestAge = _get(params, 'mainGuestAge', null)
    this.understandingGuestLevel = _get(params, 'understandingGuestLevel', null)
    this.meetingFrequency = _get(params, 'meetingFrequency', null)
    this.rating = _get(params, 'rating', null)
    this.feedback = _get(params, 'feedback', '')
    this.visitingDate = _get(params, 'visitingDate', null)
  }
}
