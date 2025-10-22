import _isEmpty from 'lodash/isEmpty'
import _has from 'lodash/has'
import _first from 'lodash/first'
import _isString from 'lodash/isString'
import _get from 'lodash/get'
import _clone from 'lodash/clone'
import _assign from 'lodash/assign'
import _isNil from 'lodash/isNil'
import _size from 'lodash/size'
import _isArray from 'lodash/isArray'
import _map from 'lodash/map'
import ConvertUtil from 'App/Lib/Common/ConvertUtil'

export default class BaseController {
  constructor() {}
  /**
   * Convert with typemap
   * @param {object} dataItem
   * @param {object} typeMapProperties
   * @returns object
   */
  public convertItem(data, typeMap) {
    let matched = {}

    if (_isEmpty(typeMap)) {
      return data
    }

    if (_isString(typeMap)) {
      matched = ConvertUtil.convertDataToType(data, typeMap)
      return matched
    }

    _map(data, (value, key) => {
      let mapConfig = {}
      if (_has(typeMap, key)) {
        mapConfig = typeMap[key]
      } else if (_has(typeMap, '*') && !_isString(_get(typeMap, '*'))) {
        // without string
        mapConfig = typeMap['*']
      } else if (_has(typeMap, '*') && _isString(_get(typeMap, '*'))) {
        // with string
        mapConfig = typeMap['*']
      } else {
        return
      }

      if (!_isString(mapConfig)) {
        let newData = {}
        let newMatched = {}

        newData[key] = value
        if (!_isString(_get(typeMap, '*', ''))) {
          newData = value
        }

        newMatched = this.convertItem(newData, mapConfig)

        let tmpMatched = _clone(newMatched)
        if (!_isString(_get(typeMap, '*', ''))) {
          tmpMatched = {}
          tmpMatched[key] = _clone(newMatched)
        }

        _assign(matched, tmpMatched)
      } else {
        matched[key] = ConvertUtil.convertDataToType(value, mapConfig)
      }
    })

    return matched
  }

  /**
   * Begin convert object with type map
   * @param {object} data
   * @param {string} typeMap
   * @returns object
   */
  public async convertTypeMap(data, typeMap) {
    // Wrong params value
    if (_size(data) !== _size(typeMap) || _isEmpty(typeMap)) {
      return data
    }

    const matched = {}
    for (const [typeMapKey, typeMapValue] of Object.entries(typeMap)) {
      let typeMapProperties = require(`App/TypeMap/${typeMapValue}`)
      let dataItem = data[typeMapKey]

      // Return when empty typemap
      if (_isNil(typeMapProperties)) {
        _assign(matched, dataItem)
      }

      // Get first item in array only
      if (_isArray(typeMapProperties)) {
        typeMapProperties = _first(typeMapProperties)
      }

      // Convert object to json
      dataItem = ConvertUtil.convertToJson(dataItem)

      const dataConverted: Array<any> = []
      if (_isArray(dataItem)) {
        _map(dataItem, async (value) => {
          dataConverted.push(this.convertItem(value, typeMapProperties))
        })
        matched[typeMapKey] = dataConverted
      } else {
        matched[typeMapKey] = this.convertItem(dataItem, typeMapProperties)
      }
    }

    return matched
  }
}
