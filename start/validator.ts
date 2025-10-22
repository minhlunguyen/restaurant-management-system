/*
|--------------------------------------------------------------------------
| Preloaded File
|--------------------------------------------------------------------------
|
| Any code written inside this file will be executed during the application
| boot.
|
*/

import { validator } from '@ioc:Adonis/Core/Validator'
import _isEmpty from 'lodash/isEmpty'
import _map from 'lodash/map'
import _indexOf from 'lodash/indexOf'
import _first from 'lodash/first'
import _isNumber from 'lodash/isNumber'
import _size from 'lodash/size'
import _get from 'lodash/get'

validator.rule('in', async (value, values: any, options) => {
  if (_indexOf(_first(values), value) < 0) {
    options.errorReporter.report(options.pointer, 'in', `${options.field} invalid.`, options.arrayExpressionPointer)
  }
})

validator.rule('above', async (value, values: any, options) => {
  const aboveValue = _first(values)
  if (!_isNumber(aboveValue) || value <= aboveValue) {
    options.errorReporter.report(
      options.pointer,
      'above',
      `${options.field} must above ${aboveValue}.`,
      options.arrayExpressionPointer
    )
  }
})

validator.rule('rangeLength', async (value: number, values: any, options) => {
  const lengthNumber: number = value.toString().length
  values = _first(values)
  if (_size(values) < 2 || !(lengthNumber >= values[0] && lengthNumber <= values[1])) {
    options.errorReporter.report(
      options.pointer,
      'rangeLength',
      `${options.field} invalid.`,
      options.arrayExpressionPointer
    )
  }
})

validator.rule('notEmpty', async (value, values: any = [], options) => {
  values = _first(values) // eslint-disable-line
  value = _map(value, _isEmpty)
  if (_isEmpty(value)) {
    options.errorReporter.report(
      options.pointer,
      'notEmpty',
      `${options.field} is required.`,
      options.arrayExpressionPointer
    )
  }
})

validator.rule('greater', async (value, values: any, options) => {
  values = _first(values)  // eslint-disable-line
  const key = `root.${values}`
  const valueCompare = parseInt(_get(options, key))
  if (!_isNumber(value) || !_isNumber(valueCompare) || value <= valueCompare) {
    options.errorReporter.report(
      options.pointer,
      'greater',
      `${options.field} must greater than ${valueCompare}.`,
      options.arrayExpressionPointer
    )
  }
})
