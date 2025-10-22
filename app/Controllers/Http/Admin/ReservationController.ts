import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import _reduce from 'lodash/reduce'
import BaseController from 'App/Controllers/Http/BaseController'
import { ReservationRequest } from 'App/Request/ReservationRequest'
import ReservationService from 'App/Services/ReservationService'
import RestaurantService from 'App/Services/RestaurantService'
import CompanyService from 'App/Services/CompanyService'
import { ReservationListRequest } from 'App/Request/ReservationListRequest'
import { ChangeStatusReservationRequest } from 'App/Request/ChangeStatusReservationRequest'
import { ReservationUpdateRequest } from 'App/Request/ReservationUpdateRequest'
import { ChangeAmountReservationRequest } from 'App/Request/ChangeAmountReservationRequest'
import { ConfirmPaymentListRequest } from 'App/Request/ConfirmPaymentListRequest'
import { CommonListRequest } from 'App/Request/CommonListRequest'
import Helper from 'App/Lib/Common/Helper'
import View from '@ioc:Adonis/Core/View'
import { ListBillRequest } from 'App/Request/ListBillRequest'
import { ChangeBillCompanyProgressRequest } from 'App/Request/ChangeBillCompanyProgressRequest'
import { CompanyListRequest } from 'App/Request/CompanyListRequest'
import Config from '@ioc:Adonis/Core/Config'

@inject(['App/Services/ReservationService', 'App/Services/RestaurantService', 'App/Services/CompanyService'])
export default class ReservationMenuController extends BaseController {
  constructor(
    protected reservationService: ReservationService,
    protected restaurantService: RestaurantService,
    protected companyService: CompanyService
  ) {
    super()
    this.reservationService = reservationService
    this.restaurantService = restaurantService
    this.companyService = companyService
  }

  /**
   * Create new drink menu
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    const payload = new ReservationRequest(request)
    const entity = await this.reservationService.createReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * List reservation
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new ReservationListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.listReservations(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id') },
      paging,
      {
        employee: true,
        bill: true
      }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataReservationList' }
    )

    response.sendData(data)
  }
  /**
   * List confirmPaymentList
   * @param HttpContextContract
   */
  public async confirmPaymentList({ request, response }: HttpContextContract) {
    const filters = new ConfirmPaymentListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.listConfirmPayment(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id') },
      paging,
      {
        employee: true
      }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data, other: result.other },
      { pagination: 'Paginate', data: 'DataConfirmPaymentList', other: 'DataConfirmListOther' }
    )

    response.sendData(data)
  }
  /**
   * List billCompanyList
   * @param HttpContextContract
   */
  public async billCompanyList({ request, response }: HttpContextContract) {
    const filters = new ListBillRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.listBillCompany({ ...filters }, paging, {
      company: true,
      billCompany: true
    })
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataBillCompanyList' }
    )

    response.sendData(data)
  }
  /**
   * List billCompanyDetailList
   * @param HttpContextContract
   */
  public async billCompanyDetailList({ request, response, params }: HttpContextContract) {
    const filters = new CommonListRequest(request)
    const paging = request.only(['page', 'limit'])
    const { id } = params
    const result = await this.reservationService.listBillCompanyDetail(id, { ...filters }, paging, {
      employee: true,
      restaurant: true,
      company: true
    })

    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataBillDetailList' }
    )

    response.sendData(data)
  }
  /**
   * List billRestaurantList
   * @param HttpContextContract
   */
  public async billRestaurantList({ request, response }: HttpContextContract) {
    const filters = new CommonListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.listBillRestaurant({ ...filters }, paging, { restaurant: true })
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataBillList' }
    )

    response.sendData(data)
  }

  /**
   * List billRestaurantDetailList
   * @param HttpContextContract
   */
  public async billRestaurantDetailList({ request, response, params }: HttpContextContract) {
    const filters = new CommonListRequest(request)
    const paging = request.only(['page', 'limit'])
    const { id } = params
    const result = await this.reservationService.listBillRestaurantDetail(id, { ...filters }, paging, {
      employee: true,
      restaurant: true,
      company: true
    })

    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data, other: result.other },
      { pagination: 'Paginate', data: 'DataBillDetailList' }
    )

    response.sendData(data)
  }

  /**
   * Show reservation detail
   * @param HttpContextContract
   */
  public async detail({ request, response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.reservationService.getById(
        id,
        { employee: true, course: true },
        _get(request, 'userInfo.role')
      )
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }
  /**
   * Show reservation bill reservation download
   * @param HttpContextContract
   */
  public async billReservationDownload({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.reservationService.listBillCompanyDetail(
        id,
        {
          order: 'descend',
          orderBy: 'createdAt',
          role: 'admin'
        },
        { page: '1', limit: Config.get('constant.BILL_RESERVATION_PDF_LIMIT') },
        {
          employee: true,
          restaurant: true,
          company: true
        }
      )
      const companyId = id.split('+')[0]
      const entityCompany = await this.companyService.getByIdWithDeleted(companyId)
      const tableReservationHtml = Helper.buildPdfReservationHtml(_get(entity, 'data'))
      const sumUsageAmount = _reduce(
        _get(entity, 'data'),
        function (sum, item) {
          return sum + (item?.usageAmount ? item?.usageAmount : 0)
        },
        0
      )
      const totalFee = sumUsageAmount
      const vatFee = totalFee * Config.get('constant.VAT_FEE')
      const html = await View.render('pdf/BillDetail', {
        objectTotalFee: {
          totalFee: Helper.formatCurrencyJPY(totalFee),
          vatFee: Helper.formatCurrencyJPY(vatFee),
          totalFeeIncludingTax: Helper.formatCurrencyJPY(totalFee + vatFee)
        },
        reservationList: tableReservationHtml,
        company: entityCompany,
        sumUsageAmount: Helper.formatCurrencyJPY(sumUsageAmount)
      })
      const pdfBase64 = await Helper.html2Pdf(html, {})

      const data = await this.convertTypeMap({ data: { pdf: pdfBase64, id: id } }, { data: 'DataPdf' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * reservation change status
   * @param param
   */
  public async changeStatus({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeStatusReservationRequest(request)
    payload.id = id

    const entity: any = await this.reservationService.changeStatusReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * reservation change usageAmount
   * @param param
   */
  public async changeAmount({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeAmountReservationRequest(request)
    payload.id = id

    const entity: any = await this.reservationService.changeAmountReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * Edit reservation
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new ReservationUpdateRequest(request)
    payload.id = id

    const entity = await this.reservationService.updateReservation(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  /**
   * List all usage result
   * @param HttpContextContract
   */
  public async listAllUsageResult({ request, response }: HttpContextContract) {
    const filters = new ReservationListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.listReservations(filters, paging, {
      employee: true,
      restaurant: true,
      company: true
    })
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataReservationList' }
    )

    response.sendData(data)
  }

  /**
   * List usage analysis
   * @param HttpContextContract
   */
  public async listUsageAnalysis({ request, response }: HttpContextContract) {
    const filters = new CompanyListRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.reservationService.listUsageAnalysis(filters, paging)
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataCompanyList' }
    )
    response.sendData(data)
  }
  /**
   * List bill
   * @param HttpContextContract
   */
  public async billList({ request, response }: HttpContextContract) {
    const filters = new CommonListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.reservationService.billList(
      { ...filters, restaurantId: _get(request, 'restaurantInfo._id') },
      paging,
      { restaurant: true }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataBillList' }
    )

    response.sendData(data)
  }
  /**
   * reservation change status bill to In-app
   * @param param
   */
  public async billChangeToInApp({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeStatusReservationRequest(request)
    payload.id = id

    const entity: any = await this.reservationService.billChangeToInApp(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataBill' })
    response.sendData(data)
  }
  /**
   * company bill change status bill to paid
   * @param param
   */
  public async billCompanyToPaid({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeStatusReservationRequest(request)
    payload.id = id

    const entity: any = await this.reservationService.billCompanyToPaid(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataBillCompany' })
    response.sendData(data)
  }
  /**
   * reservation change status bill to paid
   * @param param
   */
  public async billChangeToPaid({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload: any = new ChangeStatusReservationRequest(request)
    payload.id = id

    const entity: any = await this.reservationService.billChangeToPaid(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataBill' })
    response.sendData(data)
  }
  /**
   * bill company change status to progress
   * @param param
   */
  public async billCompanyToProgress({ request, response }: HttpContextContract) {
    const payload: any = new ChangeBillCompanyProgressRequest(request)
    const entity: any = await this.reservationService.billCompanyToProgress(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataBillCompany' })
    response.sendData(data)
  }
  /**
   * List usage analysis
   * @param HttpContextContract
   */
  public async listUsageResultByCompany({ request, response, params }: HttpContextContract) {
    const { companyId } = params
    const filters = new ReservationListRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.reservationService.listUsageAnalysisByCompany(
      { ...filters, companyId: companyId },
      paging,
      {
        employee: true,
        restaurant: true,
        company: true
      },
      {
        employee: {
          firstName: 1,
          lastName: 1,
          gender: 1,
          location: 1,
          dayOfBirth: 1
        }
      }
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data, other: result.other },
      { pagination: 'Paginate', data: 'DataReservationList', other: 'DataUsageResultOther' }
    )
    response.sendData(data)
  }
}
