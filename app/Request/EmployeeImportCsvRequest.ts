'use strict'

import { RequestContract } from '@ioc:Adonis/Core/Request'
import _get from 'lodash/get'

export class EmployeeImportCsvRequest {
  public fileContent: string
  public fileName: string
  public mimeType: string
  public sizeType: string
  public type: string
  public companyId: string

  constructor(request: RequestContract) {
    const params = request.all()
    this.fileContent = _get(params, 'fileContent', null)
    this.fileName = _get(params, 'fileName', null)
    this.mimeType = _get(params, 'mimeType', null)
    this.sizeType = _get(params, 'sizeType', null)
    this.type = _get(params, 'type', null)
    this.companyId = _get(request, 'companyInfo._id', null)
  }
}
