import Config from '@ioc:Adonis/Core/Config'
import Env from '@ioc:Adonis/Core/Env'
import Drive from '@ioc:Adonis/Core/Drive'
const Image = require('parse-image')
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import _now from 'lodash/now'
import _has from 'lodash/has'
import EmployeeException from 'App/Exceptions/EmployeeException'
import ErrorCode from 'App/Exceptions/ErrorCode'
export default class ImageService {
  public async createImage(data: any) {
    const { type, sizeType, fileContent, mimeType } = data
    const thumbConfig = Config.get('constant.thumbnailSize')
    const imageMineType = Config.get('constant.imageMineType')

    const imgBuff = Buffer.from(fileContent, 'base64')

    const sizeInKb = imgBuff.length / 1000
    if (sizeInKb > Config.get('constant.imageMaxSize')) {
      throw new EmployeeException(
        ErrorCode.UPLOAD_IMAGE_LIMIT_SIZE.msg.replace(/{type}/, sizeType),
        ErrorCode.UPLOAD_IMAGE_LIMIT_SIZE.code
      )
    }

    const fileNamePrefix = Env.get('S3_TARGET_FOLDER') + _now() + '_' + data.fileName
    const ext = imageMineType[mimeType]
    const fileName = fileNamePrefix + ext
    await Drive.put(fileName, imgBuff, {
      ACL: 'public-read',
      ContentType: `${mimeType}`
    })

    if (!_has(thumbConfig, `${type}.${sizeType}`)) {
      throw new EmployeeException(
        ErrorCode.UPLOAD_IMAGE_TYPE_NO_SUPPORT.msg.replace(/{type}/, sizeType),
        ErrorCode.UPLOAD_IMAGE_TYPE_NO_SUPPORT.code
      )
    }

    const cropSize = _get(thumbConfig, `${type}.${sizeType}`)
    const originalFile = await Drive.getUrl(fileName)
    let file = originalFile
    if (!_isEmpty(cropSize)) {
      const cropFileContent = await this.base64ThumbnailByCrop(imgBuff, cropSize, 'CropHeight')
      const thumbImage = fileNamePrefix + '_thumb' + ext
      await Drive.put(thumbImage, cropFileContent, {
        ACL: 'public-read',
        ContentType: `${mimeType}`
      })
      file = await Drive.getUrl(thumbImage)
    }

    return {
      originalFile: originalFile,
      file: file,
      fileName: fileName,
      sizeType: sizeType,
      type: type
    }
  }

  private async base64ThumbnailByCrop(imgContent: Buffer, ImageRequestSize: any, crop = 'CropWidth'): Promise<Buffer> {
    let originalImage = new Image()
    await originalImage.setData(imgContent)

    const w = originalImage.width()
    const h = originalImage.height()
    let scalelHeight = 0
    let scaleWidth = 0
    let croplHeight = 0
    let cropWidth = 0
    let cropLeft = 0
    let cropTop = 0
    let isScale = false
    let isCrop = false

    if (crop === 'CropHeight') {
      scaleWidth = Math.min(ImageRequestSize.width, w)
      scalelHeight = Math.ceil(scaleWidth * (h / w))
      isScale = w > scaleWidth

      isCrop = scalelHeight > ImageRequestSize.height
      cropWidth = scaleWidth
      croplHeight = ImageRequestSize.height
      cropLeft = 0
      cropTop = Math.max(0, (scalelHeight - ImageRequestSize.height) / 2)
    } else {
      scalelHeight = Math.min(ImageRequestSize.height, h)
      scaleWidth = Math.ceil(scalelHeight * (w / h))
      isScale = h > scalelHeight

      isCrop = scaleWidth > ImageRequestSize.width
      cropWidth = ImageRequestSize.width
      croplHeight = scalelHeight
      cropLeft = Math.max(0, (scaleWidth - ImageRequestSize.width) / 2)
      cropTop = 0
    }

    if (isScale) {
      originalImage = await originalImage.scale({
        width: scaleWidth,
        height: scalelHeight
      })
    }

    if (isCrop) {
      originalImage = await originalImage.crop({
        width: cropWidth,
        height: croplHeight,
        left: cropLeft,
        top: cropTop
      })
    }

    const smallImageResizeContent = Buffer.from((await originalImage.data()).toString('base64'), 'base64')
    return smallImageResizeContent
  }
  public async createVideo(data: any) {
    const { type, sizeType, fileContent, mimeType } = data

    const imgBuff = Buffer.from(fileContent, 'base64')

    const sizeInKb = imgBuff.length / 1000
    if (sizeInKb > Config.get('constant.videoMaxSize')) {
      throw new EmployeeException(
        ErrorCode.UPLOAD_VIDEO_LIMIT_SIZE.msg.replace(/{type}/, sizeType),
        ErrorCode.UPLOAD_VIDEO_LIMIT_SIZE.code
      )
    }

    const fileNamePrefix = Env.get('S3_TARGET_FOLDER') + _now() + '_' + data.fileName
    const fileName = fileNamePrefix
    await Drive.put(fileName, imgBuff, {
      ACL: 'public-read',
      ContentType: `${mimeType}`
    })

    const originalFile = await Drive.getUrl(fileName)
    let file = originalFile

    return {
      originalFile: originalFile,
      file: file,
      fileName: fileName,
      sizeType: sizeType,
      type: type
    }
  }
}
