/*eslint-disable*/
import Config from '@ioc:Adonis/Core/Config'
import _isBoolean from 'lodash/isBoolean'
import _isArray from 'lodash/isArray'
import _isObject from 'lodash/isObject'
import _join from 'lodash/join'
import Helper from 'App/Lib/Common/Helper'
import moment from "moment";

export default class ConvertUtil {
  /**
   * Convert data by type
   * @param string type
   * @param mixed value
   * @return mixed
   */
  static convertDataToType (value: any, type: any) {
    switch (type) {
      case 'integer':
        value = this.convertToInteger(value)
        break

      case 'timestamp':
        value = this.convertToTimestamp(value)
        break

      case 'datetime':
        value = this.convertToDateTime(value)
        break

      case 'float':
        value = this.convertToFloat(value)
        break

      case 'string':
        value = this.convertToString(value)
        break

      case 'json':
        value = this.convertToJson(value)
        break
    }
    return value
  }

  /**
   * Return integer value
   * @param mixed value
   * @return integer
   */
  static convertToInteger (value: any) {
    let convertValue = 0
    switch (_isBoolean(value)) {
      case true:
        if (value) {
          convertValue = 1
        }
        break

      default:
        convertValue = parseInt(value)
        break
    }
    return convertValue
  }

  /**
   * Return float value
   * @param mixed value
   * @return float
   */
  static convertToFloat (value: any) {
    return parseFloat(value)
  }

  /**
   * Convert to string
   * @param mixed value
   * @return integer
   */
  static convertToString (value: any) {
    if (_isArray(value)) {
      return _join(value)
    }
    if (_isObject(value)) {
      return JSON.stringify(value)
    }
    return value
  }

  /**
   * Convert to timestamp
   * @param mixed value
   * @return integer
   */
  static convertToTimestamp (value: any) {
    return Helper.getSystemTime(value).format('x')
  }

  /**
   * Convert to date time string
   * @param mixed value
   * @return string
   */
  static convertToDateTime (value: any, customFormat: any = false) {
    let result = moment(value)
      .tz(Config.get('constant.datetime.TIMEZONE'), true)
      .format(Config.get('constant.datetime.FORMAT'))

    if (customFormat) {
      result = moment(value).tz(Config.get('constant.datetime.TIMEZONE'), true).format(customFormat)
    }

    return result
  }

  /**
   * Convert array to json
   * @param mixed value
   * @return json
   */
  static convertToJson (value: any) {
    if (_isObject(value)) {
      return JSON.parse(JSON.stringify(value))
    }
    if (_isArray(value)) {
      return value.map((el) => Object.values(el))
    }
    return value
  }
}
