/**
 * @swagger
 *   components:
 *     parameters:
 *       offsetParam:
 *         in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 0
 *           default: 1
 *         description: The number of items to skip before starting to collect the result set.
 *
 *       limitParam:
 *         in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         description: The numbers of items to return.
 *
 *       searchRestaurantAreaParam:
 *         in: query
 *         name: area
 *         required: false
 *         schema:
 *           type: array
 *           items:
 *              type: string
 *           example: ["area1", "area2", "area3"]
 *
 *       searchRestaurantPurposeParam:
 *         in: query
 *         name: purpose
 *         required: false
 *         schema:
 *           type: array
 *           items:
 *              type: string
 *           example: ["purpose1", "purpose2", "purpose3"]
 *
 *       searchRestaurantDateParam:
 *         in: query
 *         name: date
 *         required: false
 *         schema:
 *           type: string
 *           example: 2022-06-06
 *
 *       searchRestaurantTimeParam:
 *         in: query
 *         name: time
 *         required: false
 *         schema:
 *           type: string
 *           example: 17:00
 *
 *       searchRestaurantNumberOfPeopleParam:
 *         in: query
 *         name: numberOfPeople
 *         required: false
 *         schema:
 *           type: integer
 *           example: 15
 *
 *       searchRestaurantIdParam:
 *         in: query
 *         name: restaurantId
 *         required: true
 *         schema:
 *           type: string
 *           example: 62567bf58386fc1731a28751
 *
 *       recommendStartDateParam:
 *         in: query
 *         name: startDate
 *         required: false
 *         schema:
 *           type: string
 *           example: 2022-06-01
 *
 *       recommendEndDateParam:
 *         in: query
 *         name: endDate
 *         required: false
 *         schema:
 *           type: string
 *           example: 2022-06-30
 *
 *     requestBodies:
 *       employeeLogin:
 *         properties:
 *           email:
 *             type: string
 *           password:
 *             type: string
 *           deviceId:
 *             type: string
 *       forgotPassword:
 *         properties:
 *           email:
 *             type: string
 *       forgotPasswordCheck:
 *         properties:
 *           token:
 *             type: string
 *           email:
 *             type: string
 *         example:
 *           token: f3f42ea9-3104-4d13-84c0-7bcb68202f16
 *           email: demo@dev.local
 *         required:
 *           - token
 *           - email
 *       forgotPasswordChange:
 *         properties:
 *           token:
 *             type: string
 *           email:
 *             type: string
 *           password:
 *             type: string
 *           password_confirmation:
 *             type: string
 *         example:
 *           token: f3f42ea9-3104-4d13-84c0-7bcb68202f16
 *           email: demo@dev.local
 *           password: 123#abc321
 *           password_confirmation: 123#abc321
 *         required:
 *           - token
 *           - password
 *           - password_confirmation
 *       createEmployee:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           firstName:
 *             type: string
 *           lastName:
 *             type: string
 *           gender:
 *             type: number
 *           phone:
 *             type: string
 *           employeeId:
 *             type: number
 *           employeeStatus:
 *             type: string
 *           location:
 *             type: string
 *         example:
 *           email: demo@dev.local
 *           firstName: Nguyen
 *           lastName: Van A
 *           gender: 1
 *           phone: 0909123456
 *           employeeId: 001122
 *           employeeStatus: regular
 *           location: hcm
 *       createUser:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           password:
 *             type: string
 *           role:
 *             type: string
 *         example:
 *           email: demo@dev.local
 *           password: 123#abc321
 *           role: company
 *       verifyEmail:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           verifyToken:
 *             type: string
 *         example:
 *           email: demo@dev.local
 *           verifyToken: OibiHjpxHRolyPZjj2YdvpaDY2jGrc5jabZnBckzDh3jM6W0iu9rHQEzWzLjprFguqKYgcTYeLFIdauh27ptbd03zDkmpVs6viqz
 *
 *       settingPassword:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           verifyToken:
 *             type: string
 *           password:
 *             type: string
 *           password_confirmation:
 *             type: string
 *         example:
 *           email: demo@dev.local
 *           verifyToken: OibiHjpxHRolyPZjj2YdvpaDY2jGrc5jabZnBckzDh3jM6W0iu9rHQEzWzLjprFguqKYgcTYeLFIdauh27ptbd03zDkmpVs6viqz
 *           password: Aaaa@123
 *           password_confirmation: Aaaa@123
 *
 *       addRestaurantRequest:
 *         type: object
 *         properties:
 *           name:
 *             type: string
 *           photos:
 *             type: array
 *           profile:
 *             type: string
 *           email:
 *             type: string
 *           area:
 *             type: string
 *           purpose:
 *             type: array
 *           prefecture:
 *             type: string
 *           city:
 *             type: string
 *           address:
 *             type: string
 *           building:
 *             type: string
 *           phone:
 *             type: string
 *           nearestStation:
 *             type: string
 *           offDay:
 *             type: array
 *           genre:
 *             type: string
 *           dayBudgetMin:
 *             type: number
 *           dayBudgetMax:
 *             type: number
 *           nightBudgetMin:
 *             type: number
 *           nightBudgetMax:
 *             type: number
 *           url:
 *             type: string
 *           paymentMethod:
 *             type: string
 *           checkPoint:
 *             type: string
 *           pickupComment:
 *             type: string
 *           evaluationPoint:
 *             type: number
 *         example:
 *           name: Dummy name
 *           photos: [/path/the-place/image1.jpg, /path/the-place/image2.jpg]
 *           purpose: ['商談', 'その他']
 *           profile: Dummy profile
 *           email: abc@gmail.com
 *           area: Dummy prefecture
 *           prefecture: Dummy prefecture
 *           city: Dummy city
 *           address: Dummy address
 *           building: Dummy building
 *           nearestStation: Dummy nearestStation
 *           phone: 0909515123
 *           offDay: ['Sat', 'Sun']
 *           genre: 和食
 *           dayBudgetMin: 500
 *           dayBudgetMax: 5000
 *           nightBudgetMin: 1000
 *           nightBudgetMax: 10000
 *           url: https://www.google.com/
 *           paymentMethod: Dummy payment method
 *           checkPoint: ['個室/和室/洋室/カウンター', 'L字/対面/ソファー']
 *           pickupComment: Dummy pick up comment
 *           evaluationPoint: 4.5
 *         required:
 *           - name
 *           - photos
 *           - profile
 *           - email
 *           - area
 *           - prefecture
 *           - city
 *           - address
 *           - building
 *           - nearestStation
 *           - phone
 *           - offDay
 *           - genre
 *           - nightBudgetMin
 *           - nightBudgetMax
 *           - url
 *           - paymentMethod
 *       editRestaurantRequest:
 *         type: object
 *         properties:
 *           name:
 *             type: string
 *           photos:
 *             type: array
 *           profile:
 *             type: string
 *           area:
 *             type: string
 *           purpose:
 *             type: array
 *           prefecture:
 *             type: string
 *           city:
 *             type: string
 *           address:
 *             type: string
 *           building:
 *             type: string
 *           phone:
 *             type: string
 *           nearestStation:
 *             type: string
 *           offDay:
 *             type: array
 *           genre:
 *             type: string
 *           dayBudgetMin:
 *             type: number
 *           dayBudgetMax:
 *             type: number
 *           nightBudgetMin:
 *             type: number
 *           nightBudgetMax:
 *             type: number
 *           url:
 *             type: string
 *           paymentMethod:
 *             type: string
 *           checkPoint:
 *             type: string
 *           pickupComment:
 *             type: string
 *           evaluationPoint:
 *             type: number
 *         example:
 *           name: Dummy name
 *           photos: [/path/the-place/image1.jpg, /path/the-place/image2.jpg]
 *           profile: Dummy profile
 *           area: Dummy prefecture
 *           purpose: ['商談', 'その他']
 *           prefecture: Dummy prefecture
 *           city: Dummy city
 *           address: Dummy address
 *           building: Dummy building
 *           nearestStation: Dummy nearestStation
 *           phone: 0909515123
 *           offDay: ['Sat', 'Sun']
 *           genre: 和食
 *           dayBudgetMin: 500
 *           dayBudgetMax: 5000
 *           nightBudgetMin: 1000
 *           nightBudgetMax: 10000
 *           url: https://www.google.com/
 *           paymentMethod: Dummy payment method
 *           checkPoint: ['個室/和室/洋室/カウンター', 'L字/対面/ソファー']
 *           pickupComment: Dummy pick up comment
 *           evaluationPoint: 4.5
 *
 *       openHoursRestaurantRequest:
 *         type: object
 *         properties:
 *           sunday:
 *             type: string
 *           sundayStartTime:
 *             type: string
 *           sundayEndTime:
 *             type: string
 *           monday:
 *             type: string
 *           mondayStartTime:
 *             type: string
 *           mondayEndTime:
 *             type: string
 *           tuesday:
 *             type: string
 *           tuesdayStartTime:
 *             type: string
 *           tuesdayEndTime:
 *             type: string
 *           wednesday:
 *             type: string
 *           wednesdayStartTime:
 *             type: string
 *           wednesdayEndTime:
 *             type: string
 *           thursday:
 *             type: string
 *           thursdayStartTime:
 *             type: string
 *           thursdayEndTime:
 *             type: string
 *           friday:
 *             type: string
 *           fridayStartTime:
 *             type: string
 *           fridayEndTime:
 *             type: string
 *           saturday:
 *             type: string
 *           saturdayStartTime:
 *             type: string
 *           saturdayEndTime:
 *             type: string
 *         example:
 *           sunday: true
 *           sundayStartTime: "00:00"
 *           sundayEndTime: "23:30"
 *           monday: true
 *           mondayStartTime: "00:00"
 *           mondayEndTime: "23:30"
 *           tuesday: true
 *           tuesdayStartTime: "00:00"
 *           tuesdayEndTime: "23:30"
 *           wednesday: true
 *           wednesdayStartTime: "00:00"
 *           wednesdayEndTime: "23:30"
 *           thursday: true
 *           thursdayStartTime: "00:00"
 *           thursdayEndTime: "23:30"
 *           friday: true
 *           fridayStartTime: "00:00"
 *           fridayEndTime: "23:30"
 *           saturday: true
 *           saturdayStartTime: "00:00"
 *           saturdayEndTime: "23:30"
 *
 *       addCompanyRequest:
 *         type: object
 *         properties:
 *           companyName:
 *             type: string
 *           companyHp:
 *             type: string
 *           presidentName:
 *             type: string
 *           companyOperator:
 *             type: string
 *           companyOperatorEmail:
 *             type: string
 *           billManager:
 *             type: string
 *           memo:
 *             type: string
 *           numberOfEmployees:
 *             type: string
 *           industry:
 *             type: array
 *           headOffice:
 *             type: string
 *           tabPaymentMethod:
 *             type: boolean
 *         example:
 *           companyName: Google
 *           companyHp: www.google.com
 *           presidentName: John
 *           companyOperator: abc@gmail.com
 *           companyOperatorEmail: googletest@yopmail.com
 *           billManager: Jay
 *           memo: Note
 *           numberOfEmployees: 350
 *           industry: ["ハードウエア", "SIer"]
 *           headOffice: USA
 *           tabPaymentMethod: true
 *         required:
 *           - companyName
 *           - companyHp
 *           - presidentName
 *           - companyOperator
 *           - companyOperatorEmail
 *           - billManager
 *           - memo
 *           - industry
 *           - headOffice
 *       editCompanyRequest:
 *         type: object
 *         properties:
 *           companyName:
 *             type: string
 *           companyHp:
 *             type: string
 *           presidentName:
 *             type: string
 *           companyOperator:
 *             type: string
 *           billManager:
 *             type: string
 *           memo:
 *             type: string
 *           numberOfEmployees:
 *             type: string
 *           industry:
 *             type: array
 *           headOffice:
 *             type: string
 *           tabPaymentMethod:
 *             type: boolean
 *         example:
 *           companyName: Google
 *           companyHp: www.google.com
 *           presidentName: John
 *           companyOperatorEmail: googletest@yopmail.com
 *           billManager: Jay
 *           memo: Note
 *           numberOfEmployees: 350
 *           industry: ["ハードウエア", "SIer"]
 *           headOffice: USA
 *           tabPaymentMethod: true
 *
 *       editEmployee:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           firstName:
 *             type: string
 *           lastName:
 *             type: string
 *           gender:
 *             type: number
 *           phone:
 *             type: string
 *           employeeId:
 *             type: number
 *           employeeStatus:
 *             type: string
 *           location:
 *             type: string
 *         example:
 *           email: demo@dev.local
 *           firstName: Nguyen
 *           lastName: Van A
 *           gender: 1
 *           phone: 0909123456
 *           employeeId: 001122
 *           employeeStatus: regular
 *           location: hcm
 *
 *       addVacantSeatRequest:
 *         type: object
 *         properties:
 *           type:
 *             type: string
 *           seatName:
 *             type: string
 *           seatImage:
 *             type: string
 *           timeLimit:
 *             type: number
 *           numberOfPeopleAccepted:
 *             type: number
 *           receptionStartTime:
 *             type: string
 *             example: 09:00
 *           receptionEndTime:
 *             type: string
 *             example: 21:00
 *           designatedCourse:
 *             type: string
 *         example:
 *           type: Private
 *           seatName: Seat Vip
 *           seatImage: 'https://vacantseat-1.jpg'
 *           timeLimit: 2
 *           numberOfPeopleAccepted: 30
 *           receptionStartTime: 09:00
 *           receptionEndTime: 10:00
 *           designatedCourse: 624a6e09b41c154b6195b3d3
 *         required:
 *           - type
 *           - seatName
 *           - seatImage
 *           - timeLimit
 *           - numberOfPeopleAccepted
 *           - receptionStartTime
 *           - receptionEndTime
 *           - designatedCourse
 *
 *       addQuestionnaireRequest:
 *         type: object
 *         properties:
 *           reservationId:
 *             type: string
 *           employeeId:
 *             type: number
 *           restaurantId:
 *             type: string
 *           companyId:
 *             type: string
 *           recommendation:
 *             type: number
 *           atmosphere:
 *             type: number
 *           privacy:
 *             type: number
 *           staffManners:
 *             type: number
 *           staffAttentiveness:
 *             type: number
 *           foodQuantity:
 *             type: number
 *           foodLevel:
 *             type: number
 *           mainGuestAge:
 *             type: number
 *           understandingGuestLevel:
 *             type: number
 *           meetingFrequency:
 *             type: number
 *           rating:
 *             type: number
 *           feedback:
 *             type: string
 *         example:
 *           reservationId: 624a6e09b41c154b6195b3d9
 *           employeeId: 624a6e09b41c154b6195b3d2
 *           restaurantId: 624a6e09b41c154b6195b3d3
 *           companyId: 624a6e09b41c154b6195b3d7
 *           recommendation: 8
 *           atmosphere: 4
 *           privacy: 3
 *           staffManners: 5
 *           staffAttentiveness: 5
 *           foodQuantity: 3
 *           foodLevel: 3
 *           mainGuestAge: 30
 *           understandingGuestLevel: 4
 *           meetingFrequency: 3
 *           rating: 1
 *           feedback: good
 *         required:
 *           - reservationId
 *           - employeeId
 *           - restaurantId
 *           - companyId
 *           - recommendation
 *           - atmosphere
 *           - privacy
 *           - staffManners
 *           - staffAttentiveness
 *           - foodQuantity
 *           - foodLevel
 *           - mainGuestAge
 *           - understandingGuestLevel
 *           - meetingFrequency
 *           - rating
 *           - feedback
 *
 *       editVacantSeatRequest:
 *         type: object
 *         properties:
 *           type:
 *             type: string
 *           seatName:
 *             type: string
 *           seatImage:
 *             type: string
 *           timeLimit:
 *             type: number
 *           numberOfPeopleAccepted:
 *             type: number
 *           receptionStartTime:
 *             type: string
 *             example: 09:00
 *           receptionEndTime:
 *             type: string
 *             example: 21:00
 *           designatedCourse:
 *             type: string
 *         example:
 *           type: Private
 *           seatName: Seat Vip
 *           seatImage: 'https://vacantseat-1.jpg'
 *           timeLimit: 2
 *           numberOfPeopleAccepted: 30
 *           receptionStartTime: 09:00
 *           receptionEndTime: 10:00
 *           designatedCourse: 624a6e09b41c154b6195b3d3
 *
 *       employeeImportCsv:
 *         type: object
 *         properties:
 *           fileContent:
 *             type: string
 *           mimeType:
 *             type: string
 *         example:
 *           fileContent: GFzdCBOYW1lLEZpcnN0IE5hbWUsRW1wbG95bWVudCBTdGF0dXMsRS1tYWlsIGFkZHJlc3MsRW1wbG95ZWUgaWQNCk5ndXllbixWYW4gQSxyZWd1bGFyLG5ndXllbkBnbWFpbC5jb20sMTENCkxlLFRoaSBCICsgRXJyb3IsdGVtcG9yYXJ5ICsgRXJyb3IsbGVAZ21haWwuY29tLDEyDQpQaGFtLFZhbiBDLGNvbnRyYWN0LHBoYW1AZ21haWwuY29tLDEzICsgRXJyb3INCkhvYW5nLFRoaSBELHJlZ3VsYXIsaG9hbmdAZ21haWwuY29tICsgRXJyb3IsMTQNClZhbixWYW4gRSArIEVycm9yLHRlbXBvcmFyeSx2YW5AZ21haWwuY29tLDE1DQpUcmFuLFRoaSBGLGNvbnRyYWN0ICsgRXJyb3IsdHJhbkBnbWFpbC5jb20sMTYNCk9uZyxWYW4gRyxyZWd1bGFyLG9uZ0BnbWFpbC5jb20sMTcNCkNhbyxUaGkgSCx0ZW1wb3JhcnksY2FvQGdtYWlsLmNvbSwxOA==
 *           mimeType: text/csv
 *
 *       addCourseRequest:
 *         type: object
 *         properties:
 *           courseDetail:
 *             type: string
 *           courseImage:
 *             type: array
 *           courseName:
 *             type: string
 *           coursePrice:
 *             type: number
 *           openBar:
 *             type: string
 *           note:
 *             type: string
 *         example:
 *           courseDetail: detail
 *           courseImage: ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"]
 *           courseName: rice
 *           coursePrice: 3000
 *           openBar: なし
 *           note: note
 *         required:
 *           - courseDetail
 *           - courseImage
 *           - courseName
 *           - coursePrice
 *           - openBar
 *
 *       editCourseRequest:
 *         type: object
 *         properties:
 *           courseDetail:
 *             type: string
 *           courseImage:
 *             type: array
 *           courseName:
 *             type: string
 *           coursePrice:
 *             type: number
 *           openBar:
 *             type: string
 *           note:
 *             type: string
 *         example:
 *           courseDetail: detail
 *           courseImage: ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"]
 *           courseName: rice
 *           coursePrice: 3000
 *           openBar: なし
 *           note: note
 *
 *       addCommonMenuRequest:
 *         type: object
 *         properties:
 *           common:
 *             type: array
 *         example:
 *           common: [{"menuName": "fish","menuDetail": ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"],"menuPrice": 212}]
 *         required:
 *           - common
 *           - menuName
 *           - menuPrice
 *
 *       editCommonMenuRequest:
 *         type: object
 *         properties:
 *           common:
 *             type: array
 *         example:
 *           common: [{"menuName": "fish","menuDetail": ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"],"menuPrice": 212}]
 *         required:
 *           - common
 *           - menuName
 *           - menuPrice
 *
 *       addDrinkMenuRequest:
 *         type: object
 *         properties:
 *           drink:
 *             type: array
 *         example:
 *           drink: [{"category": "water","drinkName": "Aquafina","drinkPrice": 100}]
 *         required:
 *           - drink
 *           - category
 *           - drinkName
 *           - drinkPrice
 *
 *       editDrinkMenuRequest:
 *         type: object
 *         properties:
 *           drink:
 *             type: array
 *         example:
 *           drink: [{"category": "water","drinkName": "Aquafina","drinkPrice": 100}]
 *         required:
 *           - drink
 *           - category
 *           - drinkName
 *           - drinkPrice
 *
 *       addReservationRequest:
 *         type: object
 *         properties:
 *           reservationDate:
 *             type: date
 *           employeeName:
 *             type: string
 *           restaurantId:
 *             type: string
 *           companyId:
 *             type: string
 *           visitingDate:
 *             type: date
 *           visitingTime:
 *             type: date
 *           numberOfVisitors:
 *             type: number
 *           orderStatus:
 *             type: string
 *           purpose:
 *             type: string
 *           paymentMethod:
 *             type: string
 *         example:
 *           reservationDate: 2022/04/15 11:30:00
 *           employeeName: 6228186c1f89aedc13292e0e
 *           restaurantId: 62567bf58386fc1731a28751
 *           companyId: 624bed9981efa9c086cc954a
 *           visitingDate: 2022/01/05
 *           visitingTime: 10:00
 *           numberOfVisitors: 5
 *           seatType: Table
 *           menu: 624a4b1d2a936cac8bb5bfd1
 *           orderStatus: Reserved
 *           purpose: privacy
 *           paymentMethod: local
 *         required:
 *           - reservationDate
 *           - employeeName
 *           - restaurantId
 *           - companyId
 *           - visitingDate
 *           - visitingTime
 *           - numberOfVisitors
 *           - orderStatus
 *           - purpose
 *           - paymentMethod
 *
 *       editReservationRequest:
 *         type: object
 *         properties:
 *           visitingDate:
 *             type: date
 *           visitingTime:
 *             type: date
 *           numberOfVisitors:
 *             type: number
 *           orderStatus:
 *             type: string
 *           purpose:
 *             type: string
 *           paymentMethod:
 *             type: string
 *         example:
 *           visitingDate: 2022/01/05
 *           visitingTime: 10:00
 *           numberOfVisitors: 5
 *           seatType: Table
 *           menu: 624a4b1d2a936cac8bb5bfd1
 *           orderStatus: Reserved
 *           purpose: privacy
 *           paymentMethod: local
 *         required:
 *           - visitingDate
 *           - visitingTime
 *           - numberOfVisitors
 *           - orderStatus
 *           - purpose
 *           - paymentMethod
 *
 *       changeStatusReservationRequest:
 *         type: object
 *         properties:
 *           status:
 *             type: string
 *         example:
 *           status: Canceled
 *         required:
 *           - status
 *
 *       changeAmountReservationRequest:
 *         type: object
 *         properties:
 *           usageAmount:
 *             type: number
 *         example:
 *           usageAmount: 5000
 *         required:
 *           - status
 *
 *       changeEmailUserRequest:
 *         type: object
 *         properties:
 *           email:
 *             type: string
 *           role:
 *             type: string
 *         example:
 *           email: minh36929@yopmail.com
 *           role: restaurant
 *         required:
 *           - status
 *
 *       changeTabPaymentMethodRequest:
 *         type: object
 *         properties:
 *           tabPaymentMethod:
 *             type: boolean
 *         example:
 *           tabPaymentMethod: true
 *         required:
 *           - tabPaymentMethod
 *
 *       refreshTokenPayloadForm:
 *         type: object
 *         properties:
 *           refreshToken:
 *              type: string
 *           deviceId:
 *             type: string
 *         example:
 *           refreshToken: ixaeNXnhl6UBHN94t7Mi6dU0LRMy2wWngxONMieyEGdA4BTEmgwaqJeu7yyYp6U0soY9Joga0AIJEQSRtpNaKv8DGUsTCIAK8bsw
 *           deviceId: c416a9cf8c86f96030c502412eb8c32e
 *         required:
 *           - refreshToken
 *           - deviceId
 */
