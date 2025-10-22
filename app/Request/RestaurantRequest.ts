'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import { ROLE_USER } from 'Config/constant'
import _get from 'lodash/get'
import _trim from 'lodash/trim'

export class RestaurantRequest {
  public id: string
  public name: string
  public profile: string
  public email: string
  public area: string
  public purpose: any
  public nearestStation: string
  public prefecture: string
  public city: string
  public address: string
  public building: string
  public phone: string
  public openingHours: string
  public offDayText: string
  public genre: any
  public dayBudgetMin: number
  public dayBudgetMax: number
  public nightBudgetMin: number
  public nightBudgetMax: number
  public photos: any
  public videos: any
  public url: string
  public paymentMethod: string
  public checkPoint: any
  public pickupComment: string
  public evaluationPoint: number
  public restaurantId: string
  public role: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.name = _trim(_get(params, 'name', ''))
    this.profile = _get(params, 'profile', '')
    this.email = _get(params, 'email', '').toLowerCase()
    this.area = _get(params, 'area', null)
    this.purpose = _get(params, 'purpose', [])
    this.nearestStation = _trim(_get(params, 'nearestStation', ''))
    this.prefecture = _get(params, 'prefecture', '')
    this.city = _trim(_get(params, 'city', ''))
    this.address = _trim(_get(params, 'address', ''))
    this.building = _trim(_get(params, 'building', ''))
    this.phone = _get(params, 'phone', '')
    this.openingHours = _get(params, 'openingHours', '')
    this.offDayText = _get(params, 'offDayText', '')
    this.genre = _get(params, 'genre', null)
    this.dayBudgetMin = _get(params, 'dayBudgetMin', 0)
    this.dayBudgetMax = _get(params, 'dayBudgetMax', 0)
    this.nightBudgetMin = _get(params, 'nightBudgetMin', 0)
    this.nightBudgetMax = _get(params, 'nightBudgetMax', 0)
    this.photos = _get(params, 'photos', null)
    this.videos = _get(params, 'videos', null)
    this.url = _trim(_get(params, 'url', ''))
    this.paymentMethod = _trim(_get(params, 'paymentMethod', ''))
    this.checkPoint = _get(params, 'checkPoint', [])
    this.pickupComment = _get(params, 'pickupComment', '')
    this.evaluationPoint = _get(params, 'evaluationPoint', null)
    this.restaurantId = _get(params, 'restaurantId', null)
    this.role = _get(request, 'userInfo.role', null)

    if (ROLE_USER.RESTAURANT === this.role) {
      this.restaurantId = _get(request, 'restaurantInfo_id', null)
    }
  }
}
