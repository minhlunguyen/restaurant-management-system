import Route from '@ioc:Adonis/Core/Route'

// employee controller
Route.group(() => {
  Route.post('/login', 'EmployeeController.login').middleware('validator:Login')
  Route.post('/verify', 'EmployeeController.verify').middleware('validator:EmployeeVerify')
  Route.post('/forgot-password', 'EmployeeController.forgotPassword').middleware('validator:ForgotPassword')
  Route.post('/forgot-password-check', 'EmployeeController.forgotPasswordCheck').middleware(
    'validator:ForgotPasswordCheck'
  )
  Route.post('/forgot-password-change', 'EmployeeController.forgotPasswordChange').middleware(
    'validator:ForgotPasswordChange'
  )
  Route.post('/setting-password', 'EmployeeController.settingPassword').middleware('validator:EmployeeSettingPassword')
  Route.get('/view-profile', 'EmployeeController.viewProfile').middleware(['auth:employee'])
  Route.post('/update-profile', 'EmployeeController.updateProfile').middleware([
    'auth:employee',
    'validator:UpdateProfile'
  ])

  // Reservation
  Route.get('/reservation/latest-reservation', 'ReservationController.latestReservation').middleware(['auth:employee'])
  Route.get('/usage-info/:status', 'ReservationController.usageInfo').middleware(['auth:employee'])

  Route.get('/restaurant/search', 'RestaurantController.search').middleware([
    'auth:employee',
    'validator:SearchRestaurant'
  ])

  Route.get('/booking-time-available/:restaurantId', 'RestaurantController.bookingTimeAvailable').middleware([
    'auth:employee',
    'validator:BookingTimeAvailable'
  ])

  Route.get('/vacant-seat/group-seat-type', 'VacantSeatController.listSeatType').middleware([
    'auth:employee',
    'validator:SearchVacantSeat'
  ])
  Route.get('/restaurant/lists', 'RestaurantController.lists').middleware(['auth:employee'])

  Route.get('/reservation/:id', 'ReservationController.details').middleware(['auth:employee'])
  Route.put('/reservation/change-cancel-status/:id', 'ReservationController.changeCancelStatus').middleware([
    'auth:employee',
    'employeeOwner:ReservationRepo'
  ])
  Route.get('/restaurant/:id', 'RestaurantController.detail').middleware(['auth:employee'])
  Route.get('/restaurant-menu/:id', 'RestaurantController.listMenu').middleware(['auth:employee'])
  Route.get('/restaurant-check-reservation/:id', 'RestaurantController.restaurantCheckReservation').middleware([
    'auth:employee',
    'validator:RestaurantCheckReservation'
  ])
  Route.post('/reservation', 'ReservationController.create').middleware([
    'auth:employee',
    'validator:ReservationCreate'
  ])

  // Favourite
  Route.get('/favourites', 'FavouriteController.index').middleware(['auth:employee'])
  Route.post('/favourite', 'FavouriteController.create').middleware(['auth:employee', 'validator:CreateFavourite'])
  Route.delete('/favourite/:id', 'FavouriteController.delete').middleware(['auth:employee'])

  // Questionnaire
  Route.get('/questionnaires', 'QuestionnaireController.index').middleware(['auth:employee'])
  Route.get('/questionnaire/check-reservation', 'QuestionnaireController.checkReservation').middleware([
    'auth:employee'
  ])
  Route.post('/questionnaire', 'QuestionnaireController.create').middleware([
    'auth:employee',
    'validator:QuestionnaireCreate'
  ])

  // Refresh token
  Route.post('/refresh-token', 'EmployeeController.getNewToken').middleware('validator:RefreshToken')

  // Get recommend
  Route.get('/recommend/:id', 'RestaurantController.recommend').middleware([
    // 'auth:employee',
    'validator:RecommendDate'
  ])
}).namespace('App/Controllers/Http/Web')
