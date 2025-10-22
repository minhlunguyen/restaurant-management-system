import moment from 'moment-timezone'
import Config from '@ioc:Adonis/Core/Config'
import jwt from 'jsonwebtoken'
import _get from 'lodash/get'
import _merge from 'lodash/merge'
import _isNil from 'lodash/isNil'
import _keys from 'lodash/keys'
import _isEmpty from 'lodash/isEmpty'
import _shuffle from 'lodash/shuffle'
import _values from 'lodash/values'
import _forEach from 'lodash/forEach'
import _replace from 'lodash/replace'
import _sampleSize from 'lodash/sampleSize'
import _indexOf from 'lodash/indexOf'
import _map from 'lodash/map'
import { PaginatePayload, Paging } from 'App/TypeMap/InterfaceCommon'
import I18n from '@ioc:Adonis/Addons/I18n'
import { PhoneNumberUtil, PhoneNumberFormat } from 'google-libphonenumber'
const cardBrandes = {
  VISA: 'Visa',
  MASTERCARD: 'MasterCard',
  JCB: 'JCB',
  AMERICAN_EXPRESS: 'American Express',
  DINERS_CLUB: 'Diners Club',
  DISCOVER: 'Discover'
}
import pdf from 'html-pdf'
import {
  DAY_OF_OPEN_HOURS,
  PAYMENT_METHOD,
  PRICE_PERCENT_DISCOUNT,
  RESERVATION_STATUS_JSON,
  RESTAURANT_FIELD_REQUIRED
} from 'Config/constant'
import { Moment } from 'moment'

export default class Helper {
  public static randomString(length: number = 10, hasDateTime: boolean = false) {
    let result = ''
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }
    if (hasDateTime) {
      result += '_' + this.getSystemCurrentFormat()
    }
    return result
  }

  /**
   * get system unix
   * @return moment.Moment
   */
  public static getSystemUnix(time: number): moment.Moment {
    const timezone = Config.get('constant.datetime.TIMEZONE')
    return moment.unix(time).utc().tz(timezone)
  }

  /**
   * get getSystemTime
   * @return moment.Moment
   */
  public static getSystemTime(dateTime?: string, formatInput?: string): moment.Moment {
    const timezone = Config.get('constant.datetime.TIMEZONE')
    if (dateTime) {
      if (formatInput) {
        return moment.utc(dateTime, formatInput).tz(timezone)
      } else {
        return moment.utc(dateTime).tz(timezone)
      }
    } else {
      return moment().utc().tz(timezone)
    }
  }

  /**
   * get getSystemCurrentFormat
   * @return moment.Moment
   */
  public static getSystemCurrentFormat(format?: string): string {
    const momentTime = this.getSystemTime()
    return format ? momentTime.format(format) : momentTime.format(Config.get('constant.datetime.FORMAT'))
  }

  public static convertUTCZeroToJP(dateTime, format?: string): string {
    const momentTime = this.getSystemTime(dateTime).add(Config.get('constant.datetime.JP_TIMEZONE'), 'hours')
    return format ? momentTime.format(format) : momentTime.format(Config.get('constant.datetime.FORMAT'))
  }

  /**
   * get getSystemTimeFormat
   * @return string
   */
  public static getSystemTimeFormat(dateTime?: string, format?: string): string {
    const momentTime = this.getSystemTime(dateTime)
    return format ? momentTime.format(format) : momentTime.format(Config.get('constant.datetime.FORMAT'))
  }

  public static getTimeJPToUTC(dateTime: Moment): Moment {
    const momentTime = dateTime?.subtract(Config.get('constant.JP_UTC'), 'hours')
    return momentTime
  }
  public static getTimeUTCToJP(dateTime: Moment, hours?: number): Moment {
    if (!hours) hours = Config.get('constant.JP_UTC')
    const momentTime = dateTime?.add(hours, 'hours')
    return momentTime
  }
  public static getParams4Paging(data): Paging {
    let page = !_isNil(data.page) ? Number(data.page) : 1
    page = page <= 0 ? 1 : page
    const limit = !_isNil(data.limit) ? Number(data.limit) : 10
    const offset = (page - 1) * limit

    return {
      offset: offset,
      limit: limit
    }
  }

  public static addPagingIntoQuery(query, pagingPayload: PaginatePayload) {
    const pagingParams = this.getParams4Paging(pagingPayload)

    if (pagingParams) {
      pagingParams.offset && query.skip(pagingParams.offset)
      pagingParams.limit && query.limit(pagingParams.limit)
    }
  }
  /**
   * Parse any to JSON
   * @param value
   * @returns JSON
   */
  public static parseToJson(value) {
    return JSON.parse(JSON.stringify(value))
  }
  public static isJsonString(str) {
    try {
      JSON.parse(str)
    } catch (e) {
      return false
    }
    return true
  }
  public static excludeKeys(data: object, excludeKeys: Array<string>): object {
    const result = {}
    for (const [key, value] of Object.entries(Helper.parseToJson(data))) {
      if (excludeKeys.includes(key)) {
        continue
      }
      result[key] = value
    }
    return result
  }

  public static _t(key: string, params?: object | undefined, locale?: string): string {
    const lang = locale || I18n.defaultLocale
    return I18n.locale(lang).formatMessage(key, params)
  }
  /**
   * Find range date of last week
   * @param dateTime
   * @returns
   */
  public static rangeDateOfLastWeek(dateTime?: string) {
    const beginOfWeek = this.getSystemTime(dateTime).isoWeekday(Config.get('constant.dateSettings.START_OF_WEEK'))

    const lastStartOfWeek = beginOfWeek
      .clone()
      .subtract(7, 'day')
      .format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    return {
      start: lastStartOfWeek,
      end: beginOfWeek.format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    }
  }
  /**
   * Find range date of current week
   * @param dateTime
   * @returns
   */
  public static rangeDateOfCurrentWeek(dateTime?: string) {
    const beginOfWeek = this.getSystemTime(dateTime).isoWeekday(Config.get('constant.dateSettings.START_OF_WEEK'))
    const nextStartOfWeek = beginOfWeek.clone().add(7, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))

    return {
      start: beginOfWeek.format(Config.get('constant.datetime.FORMAT_ONLY_DATE')),
      end: nextStartOfWeek
    }
  }
  /**
   * Find range date of last month
   * @param dateTime
   * @returns
   */
  public static rangeDateOfLastMonth(dateTime?: string) {
    const lastMonth = this.getSystemTime(dateTime).subtract(1, 'months')
    return {
      start: lastMonth.startOf('month').format(Config.get('constant.datetime.FORMAT_ONLY_DATE')),
      end: lastMonth.endOf('month').add(1, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    }
  }
  /**
   * Find range date of current month
   * @param dateTime
   * @returns
   */
  public static rangeDateOfCurrentMonth(dateTime?: string) {
    return {
      start: this.getSystemTime(dateTime).startOf('month').format(Config.get('constant.datetime.FORMAT_ONLY_DATE')),
      end: this.getSystemTime(dateTime)
        .endOf('month')
        .add(1, 'day')
        .format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    }
  }
  /**
   * Find range date of last day
   * @param dateTime
   * @returns
   */
  public static rangeDateOfLastDay(dateTime?: string) {
    const now = this.getSystemTime(dateTime)
    return {
      start: now.clone().subtract(1, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE')),
      end: now.format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    }
  }
  /**
   * Find range date of current day
   * @param dateTime
   * @returns
   */
  public static rangeDateOfCurrentDay(dateTime?: string) {
    const now = this.getSystemTime(dateTime)
    return {
      start: now.format(Config.get('constant.datetime.FORMAT_ONLY_DATE')),
      end: now.add(1, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
    }
  }

  /**
   * Find range time between two time
   * @param startTime
   * @param endTime
   * @returns
   */
  public static rangeTwoTime(startTime: string, endTime: string, range: Array<string> = []) {
    const start: Moment = this.getSystemTime(startTime, 'HH:mm')
    const end: Moment = this.getSystemTime(endTime, 'HH:mm')
    if (start.isBefore(end)) {
      range.push(start.format('HH:mm'))
      return Helper.rangeTwoTime(start.add(30, 'minutes').format('HH:mm'), endTime, range)
    }
    range.push(end.format('HH:mm'))
    return range
  }

  public static isBetweenTime(currentTime: string, startTime: string, endTime: string) {
    const current: Moment = this.getSystemTime(currentTime, 'HH:mm')
    const start: Moment = this.getSystemTime(startTime, 'HH:mm').subtract(1, 'minutes')
    const end: Moment = this.getSystemTime(endTime, 'HH:mm').add(1, 'minutes')
    if (current.isBetween(start, end)) return true
    return false
  }

  public static getOrderFormat(order: string) {
    if (order === 'ascend') {
      return 'asc'
    }
    if (order === 'descend') {
      return 'desc'
    }
    return null
  }
  public static getOrderSort(order: string) {
    if (order === 'ascend') {
      return 1
    }
    if (order === 'descend') {
      return -1
    }
    return null
  }
  public static newLineHTML(content: string) {
    return content.replace(/\n/g, '<br>')
  }
  public static getCardBrand(cardNumber: string): string {
    if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(cardNumber.replace(/[*]/g, '0'))) {
      return cardBrandes.VISA
    }
    // eslint-disable-next-line
    if (
      /^(?:5[1-5][0-9]{2}|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)[0-9]{12}$/.test(
        cardNumber.replace(/[*]/g, '0')
      )
    ) {
      return cardBrandes.MASTERCARD
    }
    if (/^3[47][0-9]{13}$/.test(cardNumber.replace(/[*]/g, '0'))) {
      return cardBrandes.AMERICAN_EXPRESS
    }
    if (/^3(?:0[0-5]|[68][0-9])[0-9]{11}$/.test(cardNumber.replace(/[*]/g, '0'))) {
      return cardBrandes.DINERS_CLUB
    }
    if (/^6(?:011|5[0-9]{2})[0-9]{12}$/.test(cardNumber.replace(/[*]/g, '0'))) {
      return cardBrandes.DISCOVER
    }
    if (/^(?:2131|1800|35\d{3})\d{11}$/.test(cardNumber.replace(/[*]/g, '0'))) {
      return cardBrandes.JCB
    }
    return ''
  }
  public static getPhoneNumberFormat(phoneNumber: string, countryCode: string) {
    try {
      const phoneUtil: PhoneNumberUtil = PhoneNumberUtil.getInstance()
      const phone = phoneUtil.format(phoneUtil.parse(phoneNumber, countryCode), PhoneNumberFormat.E164)
      return phone
    } catch (error) {
      return ''
    }
  }
  public static getFullUserAddress(customerInfo) {
    let address = ''
    address += customerInfo.zipCode ? customerInfo.zipCode + ', ' : ''
    address += customerInfo.prefecture ? customerInfo.prefecture + ', ' : ''
    address += customerInfo.city ? customerInfo.city + ', ' : ''
    address += customerInfo.street ? customerInfo.street + ', ' : ''
    address += customerInfo.building ? customerInfo.building : ''
    return address
  }

  public static getFullNameCustomer(employeeInfo) {
    return [employeeInfo?.lastName, employeeInfo?.firstName].join(' ')
  }

  public static getNameFromEmail(email: string) {
    return _replace(email, /@[^@]+$/, '')
  }

  public static generalPassword(
    lowerCaseCount: number,
    upperCaseCount: number,
    numbersCount: number,
    specialsCount: number
  ) {
    const chars = 'abcdefghijklmnopqrstuvwxyz'
    const numberChars = '0123456789'
    const specialChars = '!$%^&*()-=+_?'
    const pickedChars = _sampleSize(chars, lowerCaseCount)
      .concat(_sampleSize(chars.toUpperCase(), upperCaseCount))
      .concat(_sampleSize(numberChars, numbersCount))
      .concat(_sampleSize(specialChars, specialsCount))
    return _shuffle(pickedChars).join('')
  }

  public static validate24Hour(payload: any) {
    const pattern = new RegExp('^([01][0-9]|2[0-3]):([0-5][0-9])$')
    if (!pattern.test(payload)) {
      return false
    }
    return true
  }
  public static priceAfterDiscount(value) {
    return (value * (1 - PRICE_PERCENT_DISCOUNT)).toFixed(0)
  }
  public static validateNumber(payload: any) {
    const { key, value } = payload
    const pattern = new RegExp(`[0-9]$`)
    if (!pattern.test(value)) {
      return {
        field: key,
        value: value,
        error: this._t('validator.employeeCreate.validateNumber')
      }
    }
    return true
  }

  public static validateMinLength(payload: any) {
    const { key, value, minLength } = payload
    if (value.length < minLength) {
      return {
        field: key,
        value: value,
        error: this._t('validator.employeeCreate.validateMinLength', { minLength: minLength })
      }
    }
    return true
  }

  public static validateMaxLength(payload: any) {
    const { key, value, maxLength } = payload
    if (value.length > maxLength) {
      return {
        field: key,
        value: value,
        error: this._t('validator.employeeCreate.validateMaxLength', { maxLength: maxLength })
      }
    }
    return true
  }

  public static validateEmail(payload: any) {
    const { key, value } = payload
    // RFC 5322 format
    const emailPattern = new RegExp(Config.get('constant.employee.EMAIL_RULE'))
    if (!emailPattern.test(value)) {
      return {
        field: key,
        value: value,
        error: this._t('company.validator.employeeCreate.email.email')
      }
    }
    return true
  }

  public static validateIn(payload: any) {
    const { key, value, inCompare } = payload
    if (_indexOf(inCompare, value) === -1) {
      return {
        field: key,
        value: value,
        error: this._t('company.validator.employeeCreate.validateInvalid')
      }
    }
    return true
  }

  public static html2Pdf(html, optsPdf) {
    const arg = _isEmpty(optsPdf) ? { footerRight: '[page]', footerFontSize: 8, zoom: 1.66 } : optsPdf
    return new Promise((resolve, reject) => {
      pdf.create(html, arg).toBuffer(function (err, buffer) {
        if (err) {
          return reject(err)
        }

        return resolve(buffer.toString('base64'))
      })
    })
  }
  public static combineKeyValue(objectKey: any, objectValue: any) {
    const data: any = {}
    _forEach(_keys(objectKey), function (value, key) {
      const convert: any = _values(objectValue)
      data[value] = convert[key]
    })
    return data
  }

  public static availableRangeVisitingTime(time: string, timeLimit: number) {
    let rangeTime: any = []
    try {
      if (!_isNil(time)) {
        const maxLoop = timeLimit * 2
        const convert = Helper.getSystemTime(Helper.getSystemTime().format('YYYY-MM-DD') + ` ${time}`)
        for (let i = 1; i < maxLoop; i++) {
          rangeTime.push(
            convert
              .clone()
              .subtract((maxLoop - i) * 30, 'minutes')
              .format('HH:mm')
          )
        }
        rangeTime.push(time)
        for (let i = 1; i < maxLoop; i++) {
          rangeTime.push(
            convert
              .clone()
              .add(i * 30, 'minutes')
              .format('HH:mm')
          )
        }
      }
      return rangeTime
    } catch (error) {
      return []
    }
  }
  /**
   * Find range date of current week
   * @param dateTime
   * @returns
   */
  public static listDayInWeek(dateTime: string, weekNumber: number = 1) {
    const number = weekNumber * 7
    const listDate: any = []
    const beginOfWeek = this.getSystemTime(dateTime).isoWeekday(Config.get('constant.dateSettings.START_OF_WEEK'))
    for (let i = 0; i < number; i++) {
      const nextStartOfWeek = beginOfWeek.clone().add(i, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
      const convert = Helper.getSystemTime(nextStartOfWeek).format('e')
      const detail: any = {}
      detail[nextStartOfWeek] = Config.get('constant.DISPLAY_DAY_OF_WEEK')[convert]
      listDate.push(detail)
    }

    return listDate
  }
  /**
   * Subtract range date
   */
  public static subtractRangeDateForUTC(rangeDate: Array<string>, subtractDate: number = 1) {
    return _map(rangeDate, function (item) {
      const object = {}
      object[Helper.getSystemTime(_keys(item)[0]).subtract(subtractDate).format('YYYY-MM-DD 00:00:00')] =
        _values(item)[0]
      return object
    })
  }
  /**
   * Find range date from start date and end date
   * @param startDate
   * @param endDate
   * @returns
   */
  public static listRangeDateFromStartEnd(startDate: string, endDate: string) {
    const listDate: any = []
    const beginOfDate = this.getSystemTime(startDate)
    const endOfDate = this.getSystemTime(endDate).add(1, 'days')
    const number = endOfDate.diff(beginOfDate, 'days')
    for (let i = 0; i < number; i++) {
      const nextDate = beginOfDate.clone().add(i, 'day').format(Config.get('constant.datetime.FORMAT_ONLY_DATE'))
      const convert = Helper.getSystemTime(nextDate).format('e')
      const detail: any = {}
      detail[nextDate] = Config.get('constant.DISPLAY_DAY_OF_WEEK')[convert]
      listDate.push(detail)
    }

    return listDate
  }
  /**
   * Condition generate bill
   * @param restaurantId
   * @param beginDate
   * @param endDate
   * @returns
   */
  public static async conditionBill(restaurantId, beginDate, endDate) {
    // Date condition
    const startOfMonth = !_isEmpty(beginDate)
      ? Helper.getSystemTime(beginDate)
      : Helper.getTimeJPToUTC(Helper.getSystemTime().startOf('month'))
    const endOfMonth = !_isEmpty(endDate)
      ? Helper.getSystemTime(endDate)
      : Helper.getTimeJPToUTC(Helper.getSystemTime().endOf('month'))
    return {
      restaurantId: restaurantId,
      orderStatus: RESERVATION_STATUS_JSON.Arrived,
      paymentMethod: PAYMENT_METHOD.tab,
      paymentDate: { $gte: new Date(startOfMonth.format()), $lte: new Date(endOfMonth.format()) }
    }
  }

  public static getMultiLang(ctx, file: string = 'validator', keyWord: string = '', prefix: string = '.') {
    let message: string = ''
    const { request } = ctx
    const role = _get(request, 'userInfo.role', 'employee')
    const keyLang = role + prefix + file + prefix + keyWord //admin.validator.employeeCreate

    switch (file) {
      case 'validator':
        message = ctx.i18n.validatorMessages(keyLang)
        break
      case 'message':
        // Translating message for error exception
        if (ctx.i18n.hasMessage(keyLang)) {
          message = ctx.i18n.formatMessage(keyLang)
        }
        break
    }
    return message
  }
  /**
   * Generate token
   * @param payload
   * @returns
   */
  public static generateToken(payload): string {
    const refreshToken = _get(payload, 'isRefreshToken', false)
    const secretKey = Config.get('app.jwt.options.secret')
    let expiresIn = Config.get('app.jwt.options.expiresIn')
    const info = {
      email: payload.email,
      employeeId: payload._id,
      role: 'employee'
    }
    if (refreshToken) {
      expiresIn = Config.get('constant.employee.REFRESH_TOKEN')
      _merge(info, { expiredTime: Helper.getSystemTime().add(expiresIn, 's').toDate() })
    }
    const token = jwt.sign(info, secretKey, { algorithm: 'HS256', expiresIn: `${expiresIn}s` })
    return token
  }

  /**
   * Check Restaurant Is Activated
   * @param restaurant
   * @returns
   */
  public static checkRestaurantIsActivated(restaurant): boolean {
    let isActivated = true
    _forEach(RESTAURANT_FIELD_REQUIRED, function (value) {
      if (_isNil(restaurant[value])) {
        isActivated = false
        return false
      }
    })
    return isActivated
  }

  public static checkRestaurantOpenHoursIsActivated(restaurant): boolean {
    let isActivated: boolean = false
    DAY_OF_OPEN_HOURS.map((value) => {
      if (restaurant[value]) {
        isActivated = true
      }
    })
    return isActivated
  }
  public static formatCurrencyJPY(value: number | bigint): string {
    const currencyJPY = new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' })
    return currencyJPY.format(value)
  }

  public static getListSingleDateFromRangeDate = (startDate, endDate) => {
    const dateArray: any[] = []
    let currentDate = Helper.getSystemTime(startDate, Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')).startOf(
      'day'
    )
    const stopDate = Helper.getSystemTime(endDate, Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')).endOf('day')
    while (currentDate <= stopDate) {
      dateArray.push(
        Helper.getSystemTime(currentDate as unknown as string).format(
          Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
        )
      )
      currentDate = Helper.getSystemTime(currentDate as unknown as string).add(1, 'days')
    }
    return dateArray
  }

  public static buildPdfReservationHtml(reservationList): string {
    let html: string = ''
    _forEach(reservationList, function (value) {
      html += `<tr>
      <td>${Helper.getTimeUTCToJP(moment(value?.visitingDate)).format(
        Config.get('constant.datetime.YEAR_MONTH_DATE')
      )}</td>
      <td>${value?.fullName ? value?.fullName : '従業員が削除されました'}</td>
      <td>${value?.restaurantInfo?.name ? value?.restaurantInfo?.name : 'レストランは削除されました'}</td>
      <td>${Helper.formatCurrencyJPY(_get(value, 'usageAmount', 0))}</td>
      <td>0%</td>
      <td>${Helper.formatCurrencyJPY(_get(value, 'usageAmount', 0))}</td>
    </tr>`
    })
    return html
  }
  public static async checkCronBeforeExecute(cronName, cronTimeLimit, cronTabRepo, cronNameCondition) {
    //Check have cron running
    const cronTabEntity = await cronTabRepo.first(cronNameCondition)

    if (!_isEmpty(cronTabEntity) && moment().diff(moment(cronTabEntity?.createdAt)) > cronTimeLimit) {
      // 60 minutes
      await cronTabRepo.remove(cronNameCondition)
    }

    return await cronTabRepo.insert({ cronName: cronName }) //error if exits cronName
  }
}
