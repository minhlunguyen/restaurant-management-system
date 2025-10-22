/*eslint-disable*/
declare module '@ioc:Adonis/Core/Validator' {
  interface Rules {
    in(data: any): Rule
    above(data: number): Rule
    paymentMethodType(data: any): Rule
    cardNumber(data?: any): Rule
    rangeLength(data: any): Rule
    notEmpty(data?: any): Rule
    greater(data: string): Rule
  }
}
