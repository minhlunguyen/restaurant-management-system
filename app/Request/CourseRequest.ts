'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class CourseRequest {
  public id: string
  public courseName: string
  public openBar: string
  public coursePrice: number
  public courseDetail: string
  public courseImage: any
  public note: string
  public restaurantId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.courseName = _get(params, 'courseName', '')
    this.openBar = _get(params, 'openBar', '')
    this.coursePrice = _get(params, 'coursePrice')
    this.courseDetail = _get(params, 'courseDetail', '')
    this.courseImage = _get(params, 'courseImage', '')
    this.note = _get(params, 'note', '')
    this.restaurantId = _get(params, 'restaurantId', null)
  }
}
