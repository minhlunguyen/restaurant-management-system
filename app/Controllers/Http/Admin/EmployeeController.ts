import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import EmployeeService from 'App/Services/EmployeeService'
import { inject } from '@adonisjs/fold'
import _merge from 'lodash/merge'
import BaseController from 'App/Controllers/Http/BaseController'
import { EmployeeRequest } from 'App/Request/EmployeeRequest'
import { EmployeeListRequest } from 'App/Request/EmployeeListRequest'
import { EmployeeImportCsvRequest } from 'App/Request/EmployeeImportCsvRequest'

@inject(['App/Services/EmployeeService'])
export default class EmployeeController extends BaseController {
  constructor(protected employeeService: EmployeeService) {
    super()
    this.employeeService = employeeService
  }

  public async employeeList({ request, response }: HttpContextContract) {
    const filters = new EmployeeListRequest(request)
    const paging = request.only(['page', 'limit'])

    const result = await this.employeeService.getEmployeeList(filters, paging)
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataEmployee' }
    )

    response.sendData(data)
  }

  /**
   * Create new customer in case customer cannot register
   * @param param
   */
  public async create({ request, response }: HttpContextContract) {
    // Get data as payload
    const payload = new EmployeeRequest(request)

    const entity = await this.employeeService.createEmployee(payload)

    const data = await this.convertTypeMap({ data: entity }, { data: 'DataEmployee' })
    response.sendData(data)
  }

  /**
   * Show customer detail
   * @param param
   */
  public async detail({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new EmployeeRequest(request)
    _merge(payload, { id: id })
    const employeeProfile = await this.employeeService.getByEmployeeCompanyById(payload)

    const entity = await this.convertTypeMap({ data: employeeProfile }, { data: 'DataEmployee' })
    response.sendData(entity)
  }

  /**
   * Edit employee
   * @param param
   */
  public async edit({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new EmployeeRequest(request)
    _merge(payload, { id: id })

    const entity = await this.employeeService.updateEmployee(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataEmployee' })
    response.sendData(data)
  }

  /**
   * Delete employee
   * @param param
   */
  public async delete({ request, response, params }: HttpContextContract) {
    const { id } = params
    const payload = new EmployeeRequest(request)
    _merge(payload, { id: id })

    const entity = await this.employeeService.deleteEmployee(payload)
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataEmployee' })
    response.sendData(data)
  }

  /**
   * Import employee
   * @param param
   */
  public async import({ request, response }: HttpContextContract) {
    const payload = new EmployeeImportCsvRequest(request)
    const results = await this.employeeService.importEmployee(payload)
    const data: any = {
      data: {
        result: true
      }
    }
    _merge(data['data'], {
      listErrorCsv: results.listErrorCsv,
      isImported: results.isImported
    })
    response.sendData(data)
  }
}
