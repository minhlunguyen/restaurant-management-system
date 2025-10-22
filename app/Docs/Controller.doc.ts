/**
 * @swagger
 * /login:
 *  post:
 *    summary: Login
 *    tags: [Employee]
 *    description: Login app
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/employeeLogin'
 *    responses:
 *      '200':
 *        description: Login success
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/employeeViewProfile'
 *      '401':
 *        description: Token is accepted or expired or not_existed
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */
/**
 * @swagger
 *  /verify:
 *    post:
 *      tags: [Employee]
 *      summary: Check Verify email.
 *      description: Check Verify email.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/verifyEmail'
 *      responses:
 *        '200':
 *          description: Result Verify Email check
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/verifyEmailProfile'
 *        '204':
 *          description: The resource was deleted successfully.
 *        '400':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '401':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '404':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '422':
 *          description: Not found
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /setting-password:
 *    post:
 *      tags: [Employee]
 *      summary: Setting password with verify token and email.
 *      description: Setting password with verify token and email.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/settingPassword'
 *      responses:
 *        '200':
 *          description: Setting password with verify token and email.
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/employeeViewProfile'
 *        '204':
 *          description: The resource was deleted successfully.
 *        '400':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '401':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '404':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '422':
 *          description: Not found
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 * /usage-info/:status:
 *  get:
 *    summary: List owner usage info for employoee with status
 *    tags: [Employee]
 *    description: List owner usage info for employoee with status
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display list reservation and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listUsageInfoEmployeeResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /reservation/change-cancel-status/:id:
 *  put:
 *    summary: Change status order to cancel
 *    tags: [Employee]
 *    description: Change status order to cancel
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display reservation detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/itemReservationResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /reservation/:id:
 *  get:
 *    summary: Get reservation details
 *    tags: [Employee]
 *    description: Get reservation details
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display reservation details
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/reservationEmployeeFullDetailsWithRelationshipResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /view-profile:
 *  get:
 *    summary: employee view profile
 *    tags: [Employee]
 *    description: Data profile of employoee
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display data profile
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/employeeViewProfile'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /refresh-token:
 *  post:
 *    summary: Get new token by refreshToken
 *    tags: [Employee]
 *    description: Get new token by refreshToken
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/refreshTokenPayloadForm'
 *    responses:
 *      '200':
 *        description: Login success
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/refreshTokenResponse'
 *      '401':
 *        description: Token is accepted or expired or not_existed
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 *  /update-profile:
 *    post:
 *      tags: [Employee]
 *      summary: Update employee profile
 *      description: Update employee profile.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/editEmployee'
 *      responses:
 *        '200':
 *          description: Employee profile
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/employeeViewProfile'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /restaurant/search:
 *    get:
 *      tags: [Employee]
 *      summary: Search restaurant
 *      description: Search restaurant.
 *      produces:
 *        - application/json
 *      parameters:
 *        - $ref: '#/components/parameters/offsetParam'
 *        - $ref: '#/components/parameters/limitParam'
 *        - $ref: '#/components/parameters/searchRestaurantAreaParam'
 *        - $ref: '#/components/parameters/searchRestaurantPurposeParam'
 *        - $ref: '#/components/parameters/searchRestaurantDateParam'
 *        - $ref: '#/components/parameters/searchRestaurantTimeParam'
 *        - $ref: '#/components/parameters/searchRestaurantNumberOfPeopleParam'
 *      responses:
 *        '200':
 *          description: Employee profile
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/listRestaurantSearchResponse'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /recommend/:id:
 *    get:
 *      tags: [Employee]
 *      summary: Recommend date
 *      description: Recommend date.
 *      produces:
 *        - application/json
 *      parameters:
 *        - $ref: '#/components/parameters/recommendStartDateParam'
 *        - $ref: '#/components/parameters/recommendEndDateParam'
 *      responses:
 *        '200':
 *          description: Recommend date
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/itemRecommendDateResponse'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /vacant-seat/group-seat-type:
 *    get:
 *      tags: [Employee]
 *      summary: Group seat type with condition
 *      description: Group seat type with condition
 *      produces:
 *        - application/json
 *      parameters:
 *        - $ref: '#/components/parameters/searchRestaurantIdParam'
 *        - $ref: '#/components/parameters/searchRestaurantDateParam'
 *        - $ref: '#/components/parameters/searchRestaurantTimeParam'
 *      responses:
 *        '200':
 *          description: Group seat type with condition
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/groupAvailableVacantSeatSearchResponse'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /booking-time-available/:restaurantId:
 *    get:
 *      tags: [Employee]
 *      summary: Get booking time available
 *      description: Get booking time available.
 *      produces:
 *        - application/json
 *      parameters:
 *        - $ref: '#/components/parameters/searchRestaurantDateParam'
 *      responses:
 *        '200':
 *          description: Get booking time available
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/listBookingTimeAvailableResponse'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 *  /op/employee-create:
 *    post:
 *      tags: [Employee]
 *      summary: Returns a employee has been registered finished.
 *      description: Create new employee.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/createEmployee'
 *      responses:
 *        '200':
 *          description: A Employee object
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/employeeViewProfile'
 *        '204':
 *          description: The resource was deleted successfully.
 *        '400':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '401':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '404':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '422':
 *          description: Not found
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 * /op/employees:
 *  get:
 *    summary: List all employees with pagination
 *    tags: [Employee]
 *    description: (Management employees) List all employees
 *    security:
 *      authorization: jsonwebtoken
 *    parameters:
 *      - $ref: '#/components/parameters/offsetParam'
 *      - $ref: '#/components/parameters/limitParam'
 *    responses:
 *      '200':
 *        description: Display list employees and pagination info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/listEmployeesResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/employee/:id:
 *  get:
 *    summary: Show employee detail
 *    tags: [Employee]
 *    description: Show employee detail
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display employee detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/detailEmployeeResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/employee/:id:
 *  put:
 *    summary: Edit employee
 *    tags: [Employee]
 *    description: Edit employee
 *    security:
 *      authorization: jsonwebtoken
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/editEmployee'
 *    responses:
 *      '200':
 *        description: Display restaurant detail
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/editEmployeeResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/employee/:id:
 *  delete:
 *    summary: Delete employees
 *    tags: [Employee]
 *    description: Delete employee
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Delete employees
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/deleteEmployeeResponse'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /op/employee/import-csv:
 *  post:
 *    summary: Import employees from CSV file
 *    tags: [Employee]
 *    description: Import employees from CSV file
 *    produces:
 *      - application/json
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/requestBodies/employeeImportCsv'
 *    responses:
 *      '200':
 *        description: Import employees from CSV file
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/employeeImportCsv'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /forgot-password:
 *  post:
 *    summary: Forgot password
 *    tags: [Employee]
 *    description: Forgot password
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/forgotPassword'
 *    responses:
 *      '200':
 *        description: Success
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/forgotPassword'
 *      '401':
 *        description: Token is accepted or expired or not_existed
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /forgot-password-check:
 *  post:
 *    summary: Forgot password check
 *    tags: [Employee]
 *    description: Forgot password check
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/forgotPasswordCheck'
 *    responses:
 *      '200':
 *        description: Success
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/forgotPasswordCheck'
 *      '401':
 *        description: Token is accepted or expired or not_existed
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */
/**
 * @swagger
 * /forgot-password-change:
 *  post:
 *    summary: Forgot password change
 *    tags: [Employee]
 *    description: Forgot password change
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/forgotPasswordChange'
 *    responses:
 *      '200':
 *        description: Success
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/forgotPasswordChange'
 *      '401':
 *        description: Token is accepted or expired or not_existed
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */
/**
 * @swagger
 *  /op/user-create:
 *    post:
 *      tags: [User]
 *      summary: Returns a user has been registered finished.
 *      description: Create new user.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/createUser'
 *      responses:
 *        '200':
 *          description: A User object
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/userViewProfile'
 *        '204':
 *          description: The resource was deleted successfully.
 *        '400':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '401':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '404':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '422':
 *          description: Not found
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 */
/**
 * @swagger
 *  /op/verify-email:
 *    post:
 *      tags: [User]
 *      summary: Check Verify email.
 *      description: Check Verify email.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/verifyEmail'
 *      responses:
 *        '200':
 *          description: Result Verify Email check
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/verifyEmailProfile'
 *        '204':
 *          description: The resource was deleted successfully.
 *        '400':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '401':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '404':
 *          description: Bad request
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        '422':
 *          description: Not found
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *        default:
 *          description: Unexpected error
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/Error'
 *
 */

/**
 * @swagger
 * /op/user-info:
 *  get:
 *    summary: Get user info
 *    tags: [User]
 *    description: Get user info
 *    security:
 *      authorization: jsonwebtoken
 *    responses:
 *      '200':
 *        description: Display user info
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/userViewProfile'
 *      'default':
 *        description: Unexpected error
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 *  /questionnaire:
 *    post:
 *      tags: [Employee]
 *      summary: Returns a questionnaire has been feedback finished.
 *      description: Create new questionnaire.
 *      produces:
 *        - application/json
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/requestBodies/addQuestionnaireRequest'
 *      responses:
 *        '200':
 *          description: A Questionnaire object
 *          content:
 *            application/json:
 *              schema:
 *                $ref: '#/components/responses/addQuestionnaireResponse'
 */
