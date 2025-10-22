import Config from '@ioc:Adonis/Core/Config'
import Route from '@ioc:Adonis/Core/Route'
import HealthCheck from '@ioc:Adonis/Core/HealthCheck'
import './employee'
import './dashboard'

Route.get('health', async ({ response }) => {
  const report = await HealthCheck.getReport()

  return report.healthy ? response.ok(report) : response.badRequest(report)
})

// apidoc
if (Config.get('app.enableApiDoc')) {
  Route.get('/swagger.json', async () => {
    const path = require('path')
    const swaggerJsdoc = require('swagger-jsdoc')
    const options = {
      swaggerDefinition: {
        openapi: '3.0.0',
        info: {
          title: 'The Place',
          version: '1.0.0'
        },
        servers: [
          {
            url: 'http://localhost:3333',
            description: 'local'
          }
        ],
        components: {
          securitySchemes: {
            authorization: {
              type: 'apiKey',
              in: 'header',
              name: 'authorization',
              description: ''
            }
          }
        },
        security: [
          {
            authorization: []
          }
        ]
      },
      apis: [path.join(__dirname, '..', 'app/**', '*.ts')] // files containing annotations as above
    }
    return swaggerJsdoc(options)
  })
}
