'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'
import moment from 'moment'

export class CompanyUsageRequest {
  public keyword: any
  public beginDate: Date
  public endDate: Date
  public order: string
  public orderBy: string
  public companyId: object

  constructor(request: RequestContract) {
    const params = request.all()
    const releaseDate = Config.get('constant.RELEASE_DATE')
    const reqBeginDate = _get(params, 'beginDate', '')
    const beginDate =
      !_isEmpty(reqBeginDate) && reqBeginDate > releaseDate ? reqBeginDate : Helper.getTimeJPToUTC(moment(releaseDate))
    const endOfMonth = Helper.getSystemTime().endOf('month').format('YYYY-MM-DD')

    this.keyword = _get(params, 'keyword', '')
    this.beginDate = beginDate
    this.endDate = _get(params, 'endDate', endOfMonth)
    this.order = _get(params, 'order', 'descend')
    this.orderBy = _get(params, 'orderBy', 'createdAt')
    this.companyId = _get(request, 'companyInfo._id', null)
  }
}
