declare module '@ioc:Adonis/Core/Response' {
  interface ResponseContract { // eslint-disable-line
    // eslint-disable-next-line camelcase
    sendData(payload: any, code?: any, errors?: any, error_code?: any): this
  }
}
