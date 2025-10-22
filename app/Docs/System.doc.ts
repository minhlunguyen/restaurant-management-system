/**
 * @swagger
 *
 * components:
 *   securitySchemes:
 *       BearerAuth:
 *           type: http
 *           scheme: bearer
 */

/**
 * @swagger
 * /op/restaurant:
 *  post:
 *    summary: Add new restaurant
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) add new restaurant
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addRestaurantRequest'
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/restaurants:
 *  get:
 *    summary: List all restaurants with pagination
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) List all restaurants
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list restaurants and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/restaurant/:id:
 *  get:
 *    summary: Show restaurant detail
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) show restaurant detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/restaurant-info:
 *  get:
 *    summary: Show restaurant detail by email
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) show restaurant detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/restaurant/:id:
 *  put:
 *    summary: Edit restaurant profile
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) edit restaurant profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editRestaurantRequest'
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/set-open-hours/restaurant/:id:
 *  put:
 *    summary: Set open hours
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) Set open hours
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/openHoursRestaurantRequest'
 *    responses:
 *      '200':
 *        description: Display open hours of restaurant
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/openHoursRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/restaurant/:id:
 *  delete:
 *    summary: Delete restaurant
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) delete restaurant
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete restaurant
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company:
 *  post:
 *    summary: Add new company
 *    tags: [Operator - Company]
 *    description: (Management company) add new company
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addCompanyRequest'
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/companies:
 *  get:
 *    summary: List all company with pagination
 *    tags: [Operator - Company]
 *    description: (Management company) List all companies
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list company and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */
/**
 * @swagger
 * /op/restaurants:
 *  get:
 *    summary: List all restaurants with pagination
 *    tags: [Operator - Restaurant]
 *    description: (Management restaurant) List all restaurants
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list restaurants and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listRestaurantResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company/:id:
 *  get:
 *    summary: Show company detail
 *    tags: [Operator - Company]
 *    description: (Management company) show company detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display company detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company-info/:
 *  get:
 *    summary: Show company detail by email
 *    tags: [Operator - Company]
 *    description: (Management company) show company detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display company detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company/:id:
 *  put:
 *    summary: Edit company profile
 *    tags: [Operator - Company]
 *    description: (Management company) edit company profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editCompanyRequest'
 *    responses:
 *      '200':
 *        description: Display company detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company/:id:
 *  delete:
 *    summary: Delete company
 *    tags: [Operator - Company]
 *    description: (Management company) delete company
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete company
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/vacant-seats:
 *  get:
 *    summary: List all vacant seats with pagination
 *    tags: [Operator - Restaurant - Vacant Seat]
 *    description: (Vacant Seat Management) List all Vacant Seats
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list Vacant Seats and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listVacantSeatResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/vacant-seat:
 *  post:
 *    summary: Add new Vacant Seat
 *    tags: [Operator - Restaurant - Vacant Seat]
 *    description: (Vacant Seat Management) add new Management
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addVacantSeatRequest'
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addVacantSeatResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/vacant-seat/:id:
 *  put:
 *    summary: Edit vacant seat
 *    tags: [Operator - Restaurant - Vacant Seat]
 *    description: (Vacant Seat Management) edit vacant seat
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editVacantSeatRequest'
 *    responses:
 *      '200':
 *        description: Display vacant seat detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editVacantSeatResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/vacant-seat/:id:
 *  delete:
 *    summary: Delete vacant seat
 *    tags: [Operator - Restaurant - Vacant Seat]
 *    description: (Vacant Seat Management) delete vacant seat
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display vacant seat detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editVacantSeatResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/course:
 *  post:
 *    summary: Add new Course menu
 *    tags: [Operator - Course]
 *    description: (Management course) add new course
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addCourseRequest'
 *    responses:
 *      '200':
 *        description: Display course detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addCourseResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/courses:
 *  get:
 *    summary: List all course with pagination
 *    tags: [Operator - Course]
 *    description: (Management course) List all course
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list course and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listCourseResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/course/:id:
 *  get:
 *    summary: Show course detail
 *    tags: [Operator - Course]
 *    description: (Management course) show course detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display course detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailCourseResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/course/:id:
 *  put:
 *    summary: Edit course profile
 *    tags: [Operator - Course]
 *    description: (Management course) edit course profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editCourseRequest'
 *    responses:
 *      '200':
 *        description: Display course detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editCourseResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/course/:id:
 *  delete:
 *    summary: Delete course
 *    tags: [Operator - Course]
 *    description: (Management course) delete course
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete course
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteCourseResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/common-menu:
 *  post:
 *    summary: Add new common menu
 *    tags: [Operator - Common menu]
 *    description: (Management common menu) add new common menu
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addCommonMenuRequest'
 *    responses:
 *      '200':
 *        description: Display common menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addCommonMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/common-menu:
 *  get:
 *    summary: List all common menu with pagination
 *    tags: [Operator - Common menu]
 *    description: (Management common menu) add new common menu
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list common menu and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listCommonMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/common-menu/:id:
 *  get:
 *    summary: Show common menu detail
 *    tags: [Operator - Common menu]
 *    description: (Management common menu) show common menu detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display common menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailCommonMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/common-menu/:id:
 *  put:
 *    summary: Edit common menu profile
 *    tags: [Operator - Common menu]
 *    description: (Management common menu) edit common menu profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editCommonMenuRequest'
 *    responses:
 *      '200':
 *        description: Display common menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editCommonMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/common-menu/:id:
 *  delete:
 *    summary: Delete common menu
 *    tags: [Operator - Common menu]
 *    description: (Management common menu) delete common menu
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete common menu
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteCommonMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/drink-menu:
 *  post:
 *    summary: Add new drink menu
 *    tags: [Operator - Drink menu]
 *    description: (Management drink menu) add new drink menu
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addDrinkMenuRequest'
 *    responses:
 *      '200':
 *        description: Display drink menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addDrinkMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/drink-menu:
 *  get:
 *    summary: List all drink menu with pagination
 *    tags: [Operator - Drink menu]
 *    description: (Management drink menu) add new drink menu
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list drink menu and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listDrinkMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/drink-menu/:id:
 *  get:
 *    summary: Show drink menu detail
 *    tags: [Operator - Drink menu]
 *    description: (Management drink menu) show drink menu detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display drink menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailDrinkMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/drink-menu/:id:
 *  put:
 *    summary: Edit drink menu profile
 *    tags: [Operator - Drink menu]
 *    description: (Management drink menu) edit drink menu profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editDrinkMenuRequest'
 *    responses:
 *      '200':
 *        description: Display drink menu detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editDrinkMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/drink-menu/:id:
 *  delete:
 *    summary: Delete drink menu
 *    tags: [Operator - Drink menu]
 *    description: (Management drink menu) delete drink menu
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete drink menu
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteDrinkMenuResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation:
 *  post:
 *    summary: Add new reservation
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) add new reservation
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/addReservationRequest'
 *    responses:
 *      '200':
 *        description: Display reservation detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/addReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservations:
 *  get:
 *    summary: List all reservation with pagination
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) add new reservation
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list reservation and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation/:id:
 *  get:
 *    summary: Show reservation detail
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) show reservation detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display reservation detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation/:id:
 *  put:
 *    summary: Edit reservation profile
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) edit reservation profile
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editReservationRequest'
 *    responses:
 *      '200':
 *        description: Display reservation detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation/change-status/:id:
 *  put:
 *    summary: Change status reservation
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) change status reservation
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/changeStatusReservationRequest'
 *    responses:
 *      '200':
 *        description: Change status reservation
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/changeStatusReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation/change-amount/:id:
 *  put:
 *    summary: Change amount reservation
 *    tags: [Operator - Reservation]
 *    description: (Management reservation) change amount reservation
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/changeAmountReservationRequest'
 *    responses:
 *      '200':
 *        description: Change amount reservation
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/changeAmountReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/change-email/:id:
 *  put:
 *    summary: Change email company/restaurant
 *    tags: [Operator - User]
 *    description: (Change Email) change email company/restaurant
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/changeEmailUserRequest'
 *    responses:
 *      '200':
 *        description: Change email user
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/changeEmailUserResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 * /op/company-employee-usage/:
 *  get:
 *    summary: Show usage amount of company
 *    tags: [Operator - Company]
 *    description: (Management company) show usage amount of company
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *      - in: query
 *        name: beginCreatedAt
 *        schema:
 *          type: date
 *          default: 2022-04-01
 *        required: false
 *      - in: query
 *        name: endCreatedAt
 *        schema:
 *          type: date
 *          default: 2022-04-30
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list reservation and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listCompanyEmployeeUsageResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company-usage-info/:
 *  get:
 *    summary: Show company usage info
 *    tags: [Operator - Company]
 *    description: (Management company) show company usage info
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: beginDate
 *        schema:
 *          type: date
 *          default: 2022-04-01
 *        required: false
 *      - in: query
 *        name: endDate
 *        schema:
 *          type: date
 *          default: 2022-04-30
 *        required: false
 *    responses:
 *      '200':
 *        description: Display data company usage info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/getCompanyWideUsageInfoResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation-usage-results/:
 *  get:
 *    summary: Show Usage Result Management
 *    tags: [Operator - Reservation]
 *    description: (Management) show Usage Result info
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: beginDate
 *        schema:
 *          type: date
 *          default: 2022-04-01
 *        required: false
 *      - in: query
 *        name: endDate
 *        schema:
 *          type: date
 *          default: 2022-04-30
 *        required: false
 *    responses:
 *      '200':
 *        description: Display data usage result
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listReservationUsageResultResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/reservation-usage-result/:companyId:
 *  get:
 *    summary: Show Usage Result Management By Company
 *    tags: [Operator - Reservation]
 *    description: (Management) show Usage Result info by company
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: beginDate
 *        schema:
 *          type: date
 *          default: 2022-04-01
 *        required: false
 *      - in: query
 *        name: endDate
 *        schema:
 *          type: date
 *          default: 2022-04-30
 *        required: false
 *    responses:
 *      '200':
 *        description: Display data usage result by company
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listReservationUsageResultByCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/questionnaires:
 *  get:
 *    summary: List all questionnaires with pagination
 *    tags: [Operator - Questionnaire]
 *    description: (Management Questionnaire) List all questionnaires
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - in: query
 *        name: page
 *        schema:
 *          type: number
 *          default: 1
 *        required: false
 *      - in: query
 *        name: limit
 *        schema:
 *          type: number
 *          default: 20
 *        required: false
 *    responses:
 *      '200':
 *        description: Display list questionnaires and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listQuestionnaireResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/questionnaire/:id:
 *  get:
 *    summary: Show questionnaire detail
 *    tags: [Operator - Questionnaire]
 *    description: (Management Questionnaire) show questionnaire detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display questionnaire detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailQuestionnaireResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/company/change-tab-payment/:id:
 *  put:
 *    summary: Change tab payment method of company
 *    tags: [Operator - Company]
 *    description: (Management company) change tab payment method
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/changeTabPaymentMethodRequest'
 *    responses:
 *      '200':
 *        description: Change tab payment method
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailCompanyResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */
