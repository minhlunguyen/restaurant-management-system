'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class OpenHoursRequest {
  public sunday: boolean
  public sundayStartTime: string
  public sundayEndTime: string

  public monday: boolean
  public mondayStartTime: string
  public mondayEndTime: string

  public tuesday: boolean
  public tuesdayStartTime: string
  public tuesdayEndTime: string

  public wednesday: boolean
  public wednesdayStartTime: string
  public wednesdayEndTime: string

  public thursday: boolean
  public thursdayStartTime: string
  public thursdayEndTime: string

  public friday: boolean
  public fridayStartTime: string
  public fridayEndTime: string

  public saturday: boolean
  public saturdayStartTime: string
  public saturdayEndTime: string

  public restaurantId: string

  constructor(request: RequestContract) {
    let params = request.all()
    this.sunday = _get(params, 'sunday', false)
    this.sundayStartTime = _get(params, 'sundayStartTime', '00:00')
    this.sundayEndTime = _get(params, 'sundayEndTime', '23:30')

    this.monday = _get(params, 'monday', false)
    this.mondayStartTime = _get(params, 'mondayStartTime', '00:00')
    this.mondayEndTime = _get(params, 'mondayEndTime', '23:30')

    this.tuesday = _get(params, 'tuesday', false)
    this.tuesdayStartTime = _get(params, 'tuesdayStartTime', '00:00')
    this.tuesdayEndTime = _get(params, 'tuesdayEndTime', '23:30')

    this.wednesday = _get(params, 'wednesday', false)
    this.wednesdayStartTime = _get(params, 'wednesdayStartTime', '00:00')
    this.wednesdayEndTime = _get(params, 'wednesdayEndTime', '23:30')

    this.thursday = _get(params, 'thursday', false)
    this.thursdayStartTime = _get(params, 'thursdayStartTime', '00:00')
    this.thursdayEndTime = _get(params, 'thursdayEndTime', '23:30')

    this.friday = _get(params, 'friday', false)
    this.fridayStartTime = _get(params, 'fridayStartTime', '00:00')
    this.fridayEndTime = _get(params, 'fridayEndTime', '23:30')

    this.saturday = _get(params, 'saturday', false)
    this.saturdayStartTime = _get(params, 'saturdayStartTime', '00:00')
    this.saturdayEndTime = _get(params, 'saturdayEndTime', '23:30')

    this.restaurantId = _get(request, 'restaurantInfo._id', null)
  }
}
