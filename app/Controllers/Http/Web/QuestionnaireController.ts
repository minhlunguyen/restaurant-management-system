import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import QuestionnaireService from 'App/Services/QuestionnaireService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import { QuestionnaireListRequest } from 'App/Request/QuestionnaireListRequest'
import { QuestionnaireRequest } from 'App/Request/QuestionnaireRequest'

@inject(['App/Services/QuestionnaireService'])
export default class QuestionnaireController extends BaseController {
  constructor(protected questionnaireService: QuestionnaireService) {
    super()
    this.questionnaireService = questionnaireService
  }

  /**
   * List questionnaire
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new QuestionnaireListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.questionnaireService.listQuestionnaires(filters, paging, {
      restaurant: true,
      company: true,
      employee: true
    })
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataQuestionnaireList' }
    )
    response.sendData(data)
  }

  public async checkReservation({ request, response }: HttpContextContract) {
    const employeeId = _get(request, 'userInfo._id')
    const reservationId = request.input('id')
    const entity = await this.questionnaireService.checkReservation(
      {
        reservationId: reservationId,
        employeeId: employeeId
      },
      {
        restaurant: true
      },
      {
        restaurant: { name: 1, photos: 1 }
      },
      _get(request, 'userInfo.role')
    )
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataReservation' })
    response.sendData(data)
  }

  public async create({ request, response }: HttpContextContract) {
    const payload = new QuestionnaireRequest(request)
    const employeeId = _get(request, 'userInfo._id')
    const entity = await this.questionnaireService.createQuestionnaire({ ...payload, employeeId: employeeId })
    const data = await this.convertTypeMap({ data: entity }, { data: 'DataQuestionnaire' })
    response.sendData(data)
  }
}
