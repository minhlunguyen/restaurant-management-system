import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import QuestionnaireService from 'App/Services/QuestionnaireService'
import { inject } from '@adonisjs/fold'
import _get from 'lodash/get'
import BaseController from 'App/Controllers/Http/BaseController'
import CsvBuilder from 'App/Lib/Common/CsvBuilder'
import { parse } from 'json2csv'
import { QuestionnaireListRequest } from 'App/Request/QuestionnaireListRequest'

@inject(['App/Services/QuestionnaireService'])
export default class QuestionnaireController extends BaseController {
  constructor(protected questionnaireService: QuestionnaireService) {
    super()
    this.questionnaireService = questionnaireService
  }

  /**
   * List Questionnaires
   * @param HttpContextContract
   */
  public async index({ request, response }: HttpContextContract) {
    const filters = new QuestionnaireListRequest(request)
    const paging = request.only(['page', 'limit'])
    const result = await this.questionnaireService.listQuestionnaires(
      filters,
      paging,
      {
        restaurant: true,
        reservation: true,
        employee: true
      },
      {
        reservation: {
          visitingDate: 1,
          numberOfVisitors: 1
        }
      },
      _get(request, 'userInfo.role')
    )
    const data = await this.convertTypeMap(
      { pagination: result.paginate, data: result.data },
      { pagination: 'Paginate', data: 'DataQuestionnaireList' }
    )

    response.sendData(data)
  }

  /**
   * Show questionnaire detail
   * @param HttpContextContract
   */
  public async detail({ request, response, params }: HttpContextContract) {
    try {
      const { id } = params
      const entity = await this.questionnaireService.getById(
        id,
        {
          restaurant: true,
          reservation: true,
          employee: true
        },
        {
          reservation: {
            reservationDate: 1,
            visitingDate: 1,
            numberOfVisitors: 1
          }
        },
        _get(request, 'userInfo.role')
      )
      const data = await this.convertTypeMap({ data: entity }, { data: 'DataQuestionnaire' })
      response.sendData(data)
    } catch (error) {
      throw error
    }
  }

  /**
   * Download csv file format base64
   * @param HttpContextContract
   */
  public async downloadCSV({ request, response }: HttpContextContract) {
    const filters = new QuestionnaireListRequest(request)
    let paging: any = request.only(['page', 'limit'])
    paging.all = true

    const result = await this.questionnaireService.listQuestionnaires(
      filters,
      paging,
      {
        restaurant: true,
        reservation: true,
        company: true,
        employee: true
      },
      {
        reservation: {
          visitingDate: 1,
          visitingTime: 1,
          usageAmount: 1,
          numberOfVisitors: 1
        }
      },
      _get(request, 'userInfo.role')
    )

    let csvBase64 = ''
    let rows: any = []
    if (result.data.length > 0) {
      const data = result.data
      data.map((datum) => {
        let row = Object.assign({}, datum)
        rows.push(row)
      })

      let { fields } = CsvBuilder.csvQuestionnaireList()
      const opts = { fields }
      let csv = parse(rows, opts)
      csvBase64 = Buffer.from(csv).toString('base64')
    }
    response.sendData({ csvQuestionnaireList: csvBase64 })
  }
}
