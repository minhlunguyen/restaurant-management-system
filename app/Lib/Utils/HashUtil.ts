/*eslint-disable*/
import Hash from '@ioc:Adonis/Core/Hash'

export default class HashUtil {
  /**
   * Hash password
   * @param params
   * @returns
   */
  static async hash(params) {
    const { password } = params
    return await Hash.make(password)
  }

  /**
   * Verify passsword
   * @param params
   * @returns
   */
  static async verify(params) {
    const { hashed, password } = params
    return await Hash.verify(hashed, password)
  }
}
