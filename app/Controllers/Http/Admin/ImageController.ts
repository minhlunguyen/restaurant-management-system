import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import ImageService from 'App/Services/ImageService'
import { inject } from '@adonisjs/fold'
import BaseController from 'App/Controllers/Http/BaseController'

@inject(['App/Services/ImageService'])
export default class ImageController extends BaseController {
  constructor(protected imageService: ImageService) {
    super()
    this.imageService = imageService
  }

  public async uploadImage({ request, response }: HttpContextContract) {
    const payload = request.all()
    const entity = await this.imageService.createImage(payload)
    response.sendData(entity)
  }
  public async uploadVideo({ request, response }: HttpContextContract) {
    const payload = request.all()
    const entity = await this.imageService.createVideo(payload)
    response.sendData(entity)
  }
}
