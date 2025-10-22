import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import CompanyService from 'App/Services/CompanyService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import { CompanyRequest } from 'App/Request/CompanyRequest'
import { CompanyListRequest } from 'App/Request/CompanyListRequest'
import { CompanyUsageRequest } from 'App/Request/CompanyUsageRequest'
import { ChangeTabPaymentMethodRequest } from 'App/Request/ChangeTabPaymentMethodRequest'
import UserService from 'App/Services/UserService'
import CompanyException from 'App/Exceptions/CompanyException'

@inject(['App/Services/CompanyService'])
export default class CompanyController extends BaseController {
  constructor(protected companyService: CompanyService, protected userService: UserService) {
    super()
    this.companyService = companyService
    this.userService = userService
  }

  /**
   * Create new company
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    // Get data as payload
    const payload = new CompanyRequest(request)

    const entity = await this.companyService.createCompany(payload)

    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCompany' })
    response.sendData(data)
  }

  /**
   * List companies
   * @param HttpContextContract
   */
  public async list({ request, response }: HttpContextContract) {
    const filters = new CompanyListRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.companyService.listCompanies(filters, paging)
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataCompanyList' }
    )

    response.sendData(data)
  }

  /**
   * Show company detail
   * @param HttpContextContract
   */
  public async detail({ response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.companyService.getByIdWithDeleted(id)
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataCompany' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Show company detail by email
   * @param HttpContextContract
   */
  public async detailByEmail({ request, response }: HttpContextContract) {
    try {
      const data = await this.convertTypeMap({ data: _get(request, 'companyInfo') }, { data: 'DataCompany' })
      response.sendData(data)
    } catch (error) {
      throw new CompanyException()
    }
  }

  /**
   * Edit company profile
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CompanyRequest(request)
    payload.id = id

    const entity = await this.companyService.updateCompany(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCompany' })
    response.sendData(data)
  }

  /**
   * Delete company profile
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new CompanyRequest(request)
    payload.id = id
    const entity = await this.companyService.deleteCompany(payload)
    entity.email = entity.companyOperatorEmail
    await this.userService.deleteUser(entity)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCompany' })
    response.sendData(data)
  }

  public async usageInfo({ request, response }: HttpContextContract) {
    const filters = new CompanyUsageRequest(request)

    const data = await this.companyService.getUsageInfo(filters)
    response.sendData(data)
  }

  /**
   * List employee usage
   * @param HttpContextContract
   */
  public async listEmployeeUsage({ request, response }: HttpContextContract) {
    const filters = new CompanyListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.companyService.listEmployeeUsage(
      { ...filters, companyId: _get(request, 'companyInfo._id') },
      paging
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data, other: result.other },
      { pagination: 'Paginate', data: 'DataEmployeeUsageList', other: 'DataEmployeeUsageOther' }
    )
    response.sendData(data)
  }

  /**
   * Change tab payment method
   * @param param
   */
  public async changeTabPaymentMethod({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new ChangeTabPaymentMethodRequest(request)
    payload.id = id
    const entity = await this.companyService.changeTabPaymentMethod(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataCompany' })
    response.sendData(data)
  }
}
