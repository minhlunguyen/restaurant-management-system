import { schema, rules } from '@ioc:Adonis/Core/Validator'
import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Config from '@ioc:Adonis/Core/Config'
import Helper from 'App/Lib/Common/Helper'
import _forEach from 'lodash/forEach'
import _concat from 'lodash/concat'

export default class RestaurantPayloadValidator {
  constructor(protected ctx: HttpContextContract) {}

  public convertCheckPointArray() {
    let arrOptions: any = []
    _forEach(Config.get('constant.RESTAURANT_CHECK_POINT'), (value) => {
      arrOptions = _concat(arrOptions, value)
    })
    return arrOptions
  }

  public schema = schema.create({
    name: schema.string({ trim: false }, [rules.maxLength(30)]),
    profile: schema.string.optional({ trim: true }, [rules.maxLength(500)]),
    email: schema.string({ trim: true }),
    area: schema.string.optional({ trim: true }, [rules.maxLength(30)]),
    nearestStation: schema.string.optional({ trim: true }, [rules.maxLength(30)]),
    prefecture: schema.string.optional({ trim: true }),
    city: schema.string.optional({ trim: true }, [rules.maxLength(50)]),
    address: schema.string.optional({ trim: true }, [rules.maxLength(50)]),
    building: schema.string.optional({ trim: true }, [rules.maxLength(50)]),
    phone: schema.string.optional({ trim: false }, [rules.regex(new RegExp(Config.get('constant.employee.PHONE')))]),
    openingHours: schema.string.optional({ trim: true }, [rules.maxLength(500)]),
    offDayText: schema.string.optional({ trim: true }, [rules.maxLength(500)]),
    genre: schema.string.optional({ trim: true }),
    nightBudgetMin: schema.number([rules.unsigned()]),
    nightBudgetMax: schema.number([rules.unsigned(), rules.greater('nightBudgetMin')]),
    dayBudgetMin: schema.number.optional([rules.unsigned()]),
    dayBudgetMax: schema.number.optional([rules.unsigned(), rules.greater('dayBudgetMin')]),
    photos: schema.array.optional().members(schema.string()),
    url: schema.string.optional({ trim: true }),
    paymentMethod: schema.string.optional({ trim: true }),
    checkPoint: schema.array
      .optional()
      .members(schema.string({ trim: true }, [rules.in(this.convertCheckPointArray())])),
    pickupComment: schema.string.optional({ trim: true }, [rules.maxLength(500)]),
    purpose: schema.array
      .optional()
      .members(schema.string({ trim: true }, [rules.in(Config.get('constant.RESTAURANT_PURPOSE'))])),
    evaluationPoint: schema.number.optional([rules.unsigned(), rules.range(0, 5)])
  })

  public messages = Helper.getMultiLang(this.ctx, 'validator', 'restaurantPayload')
}
