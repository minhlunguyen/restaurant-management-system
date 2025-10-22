import Route from '@ioc:Adonis/Core/Route'

Route.group(() => {
  Route.post('/image/upload', 'ImageController.uploadImage').middleware([
    'auth:admin,company,restaurant',
    'validator:OperatorUploadImage'
  ])
  Route.post('/video/upload', 'ImageController.uploadVideo').middleware([
    'auth:admin,company,restaurant',
    'validator:OperatorUploadVideo'
  ])
  Route.post('/employee-create', 'EmployeeController.create').middleware(['auth:company', 'validator:EmployeeCreate'])
  Route.get('/employees', 'EmployeeController.employeeList').middleware([
    'auth:company',
    'validator:Pagination',
    'validator:EmployeeList'
  ])
  Route.get('/employee/:id', 'EmployeeController.detail').middleware(['auth:company', 'companyOwner:EmployeeRepo'])
  Route.delete('/employee/:id', 'EmployeeController.delete').middleware(['auth:company', 'companyOwner:EmployeeRepo'])
  Route.put('/employee/:id', 'EmployeeController.edit').middleware([
    'auth:company',
    'validator:EmployeeEdit',
    'companyOwner:EmployeeRepo'
  ])
  Route.post('/employee/import-csv', 'EmployeeController.import').middleware(['auth:company'])
  Route.post('/user-create', 'UserController.create').middleware(['auth:admin', 'validator:UserCreate'])
  Route.post('/verify-email', 'UserController.verify').middleware('validator:VerifyEmail')
  Route.get('/user-info', 'UserController.userInfo').middleware(['auth:admin,company,restaurant'])

  // restaurant controller
  Route.get('/restaurants', 'RestaurantController.index').middleware(['auth:admin'])
  Route.get('/restaurant/:id', 'RestaurantController.detail').middleware(['auth:admin'])
  Route.get('/restaurant-info/', 'RestaurantController.detailByEmail').middleware(['auth:admin,restaurant'])
  Route.post('/restaurant', 'RestaurantController.create').middleware([
    'auth:admin',
    'validator:RestaurantCreatePayload'
  ])
  Route.put('/restaurant/:id', 'RestaurantController.edit').middleware([
    'auth:admin,restaurant',
    'restaurantOwner:RestaurantRepo',
    'validator:RestaurantPayload,OpenHours'
  ])
  Route.post('/set-open-hours/restaurant/:id', 'RestaurantController.updateOpenHours').middleware([
    'auth:admin,restaurant',
    'restaurantOwner:RestaurantRepo',
    'validator:OpenHours'
  ])
  Route.put('/restaurant-update-closing-days/:id', 'RestaurantController.updateClosingDays').middleware([
    'auth:admin,restaurant',
    'restaurantOwner:RestaurantRepo',
    'validator:RestaurantUpdateClosingDay'
  ])
  Route.put('/restaurant-update-google-map/:id', 'RestaurantController.updateGoogleMap').middleware([
    'auth:admin,restaurant',
    'restaurantOwner:RestaurantRepo',
    'validator:RestaurantUpdateGoogleMap'
  ])
  Route.put('/restaurant-delete-closing-days/:id', 'RestaurantController.deleteClosingDays').middleware([
    'auth:admin,restaurant'
  ])
  Route.delete('/restaurant/:id', 'RestaurantController.delete').middleware(['auth:admin'])

  // vacant seat controller
  Route.get('/vacant-seats', 'VacantSeatController.index').middleware(['auth:restaurant,admin'])
  Route.get('/vacant-seat/:id', 'VacantSeatController.detail').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:VacantSeatRepo'
  ])
  Route.post('/vacant-seat', 'VacantSeatController.create').middleware([
    'auth:restaurant,admin',
    'validator:VacantSeatPayload'
  ])
  Route.put('/vacant-seat/:id', 'VacantSeatController.edit').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:VacantSeatRepo',
    'validator:VacantSeatPayload'
  ])
  Route.delete('/vacant-seat/:id', 'VacantSeatController.delete').middleware([
    'auth:restaurant',
    'restaurantOwner:VacantSeatRepo'
  ])

  //company controller
  Route.post('/company', 'CompanyController.create').middleware(['auth:admin', 'validator:CompanyCreate'])
  Route.put('/company/:id', 'CompanyController.edit').middleware([
    'auth:admin,company',
    'companyOwner:CompanyRepo',
    'validator:CompanyCreate'
  ])
  Route.delete('/company/:id', 'CompanyController.delete').middleware(['auth:admin'])
  Route.get('/companies', 'CompanyController.list').middleware(['auth:admin', 'validator:CompanyListSearch'])
  Route.get('/company/:id', 'CompanyController.detail').middleware(['auth:admin'])
  Route.get('/company-info/', 'CompanyController.detailByEmail').middleware(['auth:admin,company'])
  Route.put('/company/change-tab-payment/:id', 'CompanyController.changeTabPaymentMethod').middleware([
    'auth:admin',
    'validator:CompanyChangeTabPayment'
  ])
  Route.get('/company-usage-info/', 'CompanyController.usageInfo').middleware([
    'auth:company',
    'validator:CompanyWideUsageInfo'
  ])
  Route.get('/company-employee-usage/', 'CompanyController.listEmployeeUsage').middleware([
    'auth:company',
    'validator:CompanyListSearch'
  ])

  // course controller
  Route.post('/course', 'CourseController.create').middleware(['auth:restaurant,admin', 'validator:CourseCreate'])
  Route.get('/courses', 'CourseController.index').middleware(['auth:restaurant,admin'])
  Route.get('/course/:id', 'CourseController.detail').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CourseRepo'
  ])
  Route.put('/course/:id', 'CourseController.edit').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CourseRepo',
    'validator:CourseUpdate'
  ])
  Route.delete('/course/:id', 'CourseController.delete').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CourseRepo'
  ])

  // common menu controller
  Route.post('/common-menu', 'CommonMenuController.create').middleware([
    'auth:restaurant,admin',
    'validator:CommonMenuCreate'
  ])
  Route.get('/common-menu', 'CommonMenuController.index').middleware(['auth:restaurant,admin'])
  Route.get('/common-menu/:id', 'CommonMenuController.detail').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CommonMenuRepo'
  ])
  Route.put('/common-menu/:id', 'CommonMenuController.edit').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CommonMenuRepo',
    'validator:CommonMenuUpdate'
  ])
  Route.delete('/common-menu/:id', 'CommonMenuController.delete').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:CommonMenuRepo'
  ])

  // drink menu controller
  Route.post('/drink-menu', 'DrinkMenuController.create').middleware([
    'auth:restaurant,admin',
    'validator:DrinkMenuCreate'
  ])
  Route.get('/drink-menu', 'DrinkMenuController.index').middleware(['auth:restaurant,admin'])
  Route.get('/drink-menu/:id', 'DrinkMenuController.detail').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:DrinkMenuRepo'
  ])
  Route.put('/drink-menu/:id', 'DrinkMenuController.edit').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:DrinkMenuRepo',
    'validator:DrinkMenuUpdate'
  ])
  Route.delete('/drink-menu/:id', 'DrinkMenuController.delete').middleware([
    'auth:restaurant,admin',
    'restaurantOwner:DrinkMenuRepo'
  ])

  //reservation
  Route.post('/reservation', 'ReservationController.create').middleware([
    'auth:restaurant',
    'validator:ReservationCreate'
  ])
  Route.get('/reservations', 'ReservationController.index').middleware(['auth:restaurant'])
  Route.get('/reservation/:id', 'ReservationController.detail').middleware([
    'auth:admin,restaurant',
    'restaurantOwner:ReservationRepo'
  ])
  Route.put('/reservation/change-status/:id', 'ReservationController.changeStatus').middleware([
    'auth:restaurant',
    'restaurantOwner:ReservationRepo',
    'validator:ReservationChangeStatus'
  ])
  Route.put('/reservation/:id', 'ReservationController.edit').middleware([
    'auth:restaurant',
    'restaurantOwner:ReservationRepo',
    'validator:ReservationUpdate'
  ])
  Route.put('/reservation/change-amount/:id', 'ReservationController.changeAmount').middleware([
    'auth:restaurant',
    'restaurantOwner:ReservationRepo',
    'validator:ReservationChangeAmount'
  ])
  Route.get('/all-reservation-usage-results', 'ReservationController.listAllUsageResult').middleware([
    'auth:admin',
    'validator:ReservationListSearch'
  ])
  Route.get('/reservation-usage-results', 'ReservationController.listUsageAnalysis').middleware([
    'auth:admin',
    'validator:ReservationListSearch'
  ])
  Route.get('/reservation-usage-result/:companyId', 'ReservationController.listUsageResultByCompany').middleware([
    'auth:admin',
    'validator:ReservationListSearch'
  ])
  Route.put('/change-email/:id', 'UserController.changeEmail').middleware(['auth:admin', 'validator:UserChangeEmail'])

  Route.get('/confirm-payment-list', 'ReservationController.confirmPaymentList').middleware([
    'auth:restaurant',
    'validator:RestaurantConfirmPayment'
  ])

  Route.get('/bills', 'ReservationController.billList').middleware(['auth:restaurant'])
  Route.put('/bill-change-to-inApp/:id', 'ReservationController.billChangeToInApp').middleware([
    'auth:restaurant',
    'restaurantOwner:ReservationRepo',
    'validator:ReservationChangeStatus'
  ])
  Route.put('/bill-change-to-paid/:id', 'ReservationController.billChangeToPaid').middleware([
    'auth:admin',
    'validator:ReservationChangeStatus'
  ])
  Route.put('/bill-company-to-progress', 'ReservationController.billCompanyToProgress').middleware([
    'auth:admin',
    'validator:CreateGenerateBill'
  ])
  Route.put('/bill-company-to-paid/:id', 'ReservationController.billCompanyToPaid').middleware([
    'auth:admin',
    'validator:ReservationChangeStatus'
  ])
  Route.get('/bill-restaurant', 'ReservationController.billRestaurantList').middleware(['auth:admin'])
  Route.get('/bill-company', 'ReservationController.billCompanyList').middleware(['auth:admin'])
  Route.get('/bill-company/:id', 'ReservationController.billCompanyDetailList').middleware(['auth:admin'])
  Route.get('/bill-restaurant/:id', 'ReservationController.billRestaurantDetailList').middleware([
    'auth:admin,restaurant'
  ])
  Route.get('/bill-reservation-download/:id', 'ReservationController.billReservationDownload').middleware([
    'auth:admin'
  ])

  // questionnaire
  Route.get('/questionnaires', 'QuestionnaireController.index').middleware(['auth:admin'])
  Route.get('/questionnaire/:id', 'QuestionnaireController.detail').middleware(['auth:admin'])
  Route.get('/questionnaires/download', 'QuestionnaireController.downloadCSV').middleware(['auth:admin'])
})
  .namespace('App/Controllers/Http/Admin')
  .prefix('op')
