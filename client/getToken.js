'use strict'

const jwt = require('jsonwebtoken')
const moment = require('moment-timezone')
const url = require('url')

const NOW = moment().unix()
const HOST = 'http://localhost:3333'
const SECRETKEY = 'MidicqnqD5JF6wA3tGX1gDJtYuDCb9zh'

function generateToken () {
  const address = new url.URL(HOST).host
  const token = jwt.sign(
    {
      iss: address,
      aud: address,
      jti: '4f1g23a12aa',
      iat: NOW,
      nbf: NOW + 60,
      exp: NOW + 3600
    },
    SECRETKEY,
    { algorithm: 'HS256' }
  )
  // eslint-disable-next-line no-console
  console.log(`Token: ${token} \n`)
}

generateToken()
