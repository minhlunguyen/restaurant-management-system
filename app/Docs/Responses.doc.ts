/**
 * @swagger
 *   components:
 *     responses:
 *       forgotPassword:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *       forgotPasswordCheck:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *       forgotPasswordChange:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *       employeeViewProfile:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                  $ref: '#/components/responses/itemEmployeeResponse'
 *       itemEmployeeResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: _id.
 *             example: 6189d2fb9f97f2cc973ad5b2
 *           token:
 *             type: string
 *             description: token.
 *           email:
 *             type: string
 *             description: The email.
 *             example: demo@dev.local
 *           firstName:
 *             type: string
 *             description: First name
 *             example: A
 *           lastName:
 *             type: string
 *             description: last name
 *             example: Nguyen Van
 *           status:
 *             type: string
 *             description: The Status
 *             example: active
 *           employeeStatus:
 *             type: string
 *             description: employee Status
 *             example: regular
 *           employeeId:
 *             type: string
 *             description: last name
 *             example: 1234
 *           gender:
 *             type: number
 *             description: 0 male, 1 female, 2 other
 *             example: 0
 *           dayOfBirth:
 *             type: string
 *             description: Day of birth
 *             example: 2000-01-01
 *           phone:
 *             type: string
 *             description: Phone number
 *             example: 0909112233
 *           location:
 *             type: string
 *             description: Location
 *             example: HCM
 *           refreshToken:
 *             type: string
 *             example: ixaeNXnhl6UBHN94t7Mi6dU0LRMy2wWngxONMieyEGdA4BTEmgwaqJeu7yyYp6U0soY9Joga0AIJEQSRtpNaKv8DGUsTCIAK8bsw
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       itemRestaurantResponse:
 *         type: object
 *         properties:
 *           name:
 *             type: string
 *             description: The name.
 *             example: Dummy name
 *           email:
 *             type: string
 *             description: The email.
 *             example: abc@gmail.com
 *           photos:
 *             type: array
 *             description: The photos.
 *             example: [/path/the-place/images1.png, /path/the-place/images2.png]
 *           profile:
 *             type: string
 *             description: The profile.
 *             example: Dummy profile
 *           area:
 *             type: string
 *             description: The area.
 *             example: Dummy area
 *           prefecture:
 *             type: string
 *             description: The prefecture.
 *             example: Dummy prefecture
 *           city:
 *             type: string
 *             description: The city.
 *             example: Dummy city
 *           address:
 *             type: string
 *             description: The address.
 *             example: Dummy address
 *           building:
 *             type: string
 *             description: The building.
 *             example: Dummy building
 *           nearestStation:
 *             type: string
 *             description: The nearestStation.
 *             example: Dummy nearestStation
 *           phone:
 *             type: string
 *             description: Phone number.
 *             example: "0909112233"
 *           offDay:
 *             type: array
 *             description: The offDay.
 *             example: ['Sat', 'Sun']
 *           dayBudgetMin:
 *             type: number
 *             description: The budget.
 *             example: 500
 *           dayBudgetMax:
 *             type: number
 *             description: The budget.
 *             example: 5000
 *           nightBudgetMin:
 *             type: number
 *             description: The budget.
 *             example: 1000
 *           nightBudgetMax:
 *             type: number
 *             description: The budget.
 *             example: 10000
 *           genre:
 *             type: string
 *             description: The genre.
 *             example: Dummy genre
 *           url:
 *             type: string
 *             description: The url.
 *             example: Dummy url
 *           paymentMethod:
 *             type: string
 *             description: The paymentMethod.
 *             example: Dummy paymentMethod
 *           checkPoint:
 *             type: string
 *             description: The check point.
 *             example: ['個室/和室/洋室/カウンター', 'L字/対面/ソファー']
 *           pickupComment:
 *             type: string
 *             description: The pick up comment.
 *             example: Dummy pick up comment
 *           openHours:
 *             type: object
 *             description: Show open hours.
 *             example: {
 *               "sunday": true,
 *               "sundayStartTime": "00:00",
 *               "sundayEndTime": "23:30",
 *               "monday": true,
 *               "mondayStartTime": "00:00",
 *               "mondayEndTime": "23:30",
 *               "tuesday": true,
 *               "tuesdayStartTime": "00:00",
 *               "tuesdayEndTime": "23:30",
 *               "wednesday": true,
 *               "wednesdayStartTime": "00:00",
 *               "wednesdayEndTime": "23:30",
 *               "thursday": true,
 *               "thursdayStartTime": "00:00",
 *               "thursdayEndTime": "23:30",
 *               "friday": true,
 *               "fridayStartTime": "00:00",
 *               "fridayEndTime": "23:30",
 *               "saturday": true,
 *               "saturdayStartTime": "00:00",
 *               "saturdayEndTime": "23:30",
 *               "restaurantId": "62bd6e4ccd24b00faa3fe145"
 *              }
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       openHoursRestaurantResponse:
 *         type: object
 *         properties:
 *           sunday:
 *             type: string
 *             example: true
 *           sundayStartTime:
 *             type: string
 *             example: 00:00
 *           sundayEndTime:
 *             type: string
 *             example: 23:00
 *           monday:
 *             type: string
 *             example: true
 *           mondayStartTime:
 *             type: string
 *             example: 00:00
 *           mondayEndTime:
 *             type: string
 *             example: 23:00
 *           tuesday:
 *             type: string
 *             example: true
 *           tuesdayStartTime:
 *             type: string
 *             example: 00:00
 *           tuesdayEndTime:
 *             type: string
 *             example: 23:00
 *           wednesday:
 *             type: string
 *             example: true
 *           wednesdayStartTime:
 *             type: string
 *             example: 00:00
 *           wednesdayEndTime:
 *             type: string
 *             example: 23:00
 *           thursday:
 *             type: string
 *             example: true
 *           thursdayStartTime:
 *             type: string
 *             example: 00:00
 *           thursdayEndTime:
 *             type: string
 *             example: 23:00
 *           friday:
 *             type: string
 *             example: true
 *           fridayStartTime:
 *             type: string
 *             example: 00:00
 *           fridayEndTime:
 *             type: string
 *             example: 23:00
 *           saturday:
 *             type: string
 *             example: true
 *           saturdayStartTime:
 *             type: string
 *             example: 00:00
 *           saturdayEndTime:
 *             type: string
 *             example: 23:00
 *
 *       itemCompanyResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 62412a2f5918d1f7fbb11d46
 *           companyName:
 *             type: string
 *             description: The name company.
 *             example: Google
 *           companyHp:
 *             type: string
 *             description: The url.
 *             example: www.google.com
 *           presidentName:
 *             type: string
 *             description: President Name
 *             example: Jack
 *           companyOperator:
 *             type: string
 *             description: Company Operator
 *             example: Harry
 *           companyOperatorEmail:
 *             type: string
 *             description: Company Operator Email
 *             example: googletest@yopmail.com
 *           billManager:
 *             type: string
 *             description: Bill Manager
 *             example: Jay
 *           memo:
 *             type: string
 *             description: Memo.
 *             example: "Note"
 *           industry:
 *             type: array
 *             description: Industry
 *             example: ["ハードウエア", "SIer"]
 *           headOffice:
 *             type: string
 *             description: Head office.
 *             example: USA
 *           tabPaymentMethod:
 *             type: boolean
 *             description: The tab payment method
 *             example: true
 *           sum_numberOfVisitors:
 *             type: number
 *             description: The sum number Of Visitors.
 *             example: 10
 *           sum_usage_amount:
 *             type: number
 *             description: The sum usage amout.
 *             example: 5000
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *       itemCourseResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254d7117a4db3de9b8ae65f
 *           courseName:
 *             type: string
 *             description: The course name
 *             example: rice
 *           courseDetail:
 *             type: string
 *             description: The course detail
 *             example: detail
 *           courseImage:
 *             type: array
 *             description: The image of course
 *             example: ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"]
 *           coursePrice:
 *             type: number
 *             description: The price of course
 *             example: 3000
 *           note:
 *             type: string
 *             description: The note of course
 *             example: note
 *           openBar:
 *             type: string
 *             description: all you can drink なし/あり
 *             example: なし
 *           restaurantId:
 *             type: string
 *             description: restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       itemCommonMenuResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254e7cf632a5fe0ccdd4024
 *           menuName:
 *             type: string
 *             description: The menu common name
 *             example: fish
 *           menuDetail:
 *             type: array
 *             description: The image of menu common detail
 *             example: ["https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1649727129942_chef-avatar.jpg_thumb.jpg"]
 *           menuPrice:
 *             type: number
 *             description: The price of menu common
 *             example: 3000
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       itemDrinkMenuResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254f1fdb3aa7d50776ef3f9
 *           category:
 *             type: string
 *             description: The drink category
 *             example: water
 *           drinkName:
 *             type: string
 *             description: The drink menu name
 *             example: Aquafina
 *           drinkPrice:
 *             type: number
 *             description: The price of menu drink
 *             example: 100
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       itemReservationResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254fe2dd53e8daaf16ec0d5
 *           reservationDate:
 *             type: date
 *             description: The reservation date
 *             example: 2022-04-15 11:30:00
 *           employeeName:
 *             type: string
 *             description: The employeeName name (id)
 *             example: 6228186c1f89aedc13292e0e
 *           restaurantId:
 *             type: string
 *             description: The restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           visitingDate:
 *             type: string
 *             description: visiting date
 *             example: 2022-01-04T17:00:00.000Z
 *           visitingTime:
 *             type: string
 *             description: visiting time
 *             example: 10:00
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           seatType:
 *             type: string
 *             description: Seat type
 *             example: Table
 *           menu:
 *             type: string
 *             description: menu
 *             example: 624a4b1d2a936cac8bb5bfd1
 *           quantity:
 *             type: number
 *             description: The quantity of course
 *             example: 1
 *           orderStatus:
 *             type: string
 *             description: order status
 *             example: Reserved
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           paymentMethod:
 *             type: string
 *             description: payment method
 *             example: local
 *           purposeMeal:
 *             type: string
 *             description: Purpose of the meal
 *             example:
 *           ownParticipants:
 *             type: string
 *             description: Own Participants
 *             example:
 *           nameOtherCompany:
 *             type: string
 *             description: Name of the the other company
 *             example:
 *           otherParticipants:
 *             type: string
 *             description: Other Participants
 *             example:
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: 3500
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *       itemCompanyEmployeeUsageResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 62569637e23321b183e27fd2
 *           createdAt:
 *             type: date
 *             description: The create date
 *             example: 2022-04-13 16:21:59
 *           fullName:
 *             type: string
 *             description: The fullName
 *             example: Tan Gevo
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: null
 *       itemReservationChangeStatusResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254fe2dd53e8daaf16ec0d5
 *           reservationDate:
 *             type: date
 *             description: The reservation date
 *             example: 2022-04-15 11:30:00
 *           employeeName:
 *             type: string
 *             description: The employeeName name (id)
 *             example: 6228186c1f89aedc13292e0e
 *           restaurantId:
 *             type: string
 *             description: The restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           visitingDate:
 *             type: string
 *             description: visiting date
 *             example: 2022-01-04T17:00:00.000Z
 *           visitingTime:
 *             type: string
 *             description: visiting time
 *             example: 10:00
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           seatType:
 *             type: string
 *             description: Seat type
 *             example: Table
 *           menu:
 *             type: string
 *             description: menu
 *             example: 624a4b1d2a936cac8bb5bfd1
 *           quantity:
 *             type: number
 *             description: The quantity of course
 *             example: 1
 *           orderStatus:
 *             type: string
 *             description: order status
 *             example: Canceled
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           paymentMethod:
 *             type: string
 *             description: payment method
 *             example: local
 *           purposeMeal:
 *             type: string
 *             description: Purpose of the meal
 *             example:
 *           ownParticipants:
 *             type: string
 *             description: Own Participants
 *             example:
 *           nameOtherCompany:
 *             type: string
 *             description: Name of the the other company
 *             example:
 *           otherParticipants:
 *             type: string
 *             description: Other Participants
 *             example:
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: null
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *       itemReservationChangeAmountResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254fe2dd53e8daaf16ec0d5
 *           reservationDate:
 *             type: date
 *             description: The reservation date
 *             example: 2022-04-15 11:30:00
 *           employeeName:
 *             type: string
 *             description: The employeeName name (id)
 *             example: 6228186c1f89aedc13292e0e
 *           restaurantId:
 *             type: string
 *             description: The restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           visitingDate:
 *             type: string
 *             description: visiting date
 *             example: 2022-01-04T17:00:00.000Z
 *           visitingTime:
 *             type: string
 *             description: visiting time
 *             example: 10:00
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           seatType:
 *             type: string
 *             description: Seat type
 *             example: Table
 *           menu:
 *             type: string
 *             description: menu
 *             example: 624a4b1d2a936cac8bb5bfd1
 *           quantity:
 *             type: number
 *             description: The quantity of course
 *             example: 1
 *           orderStatus:
 *             type: string
 *             description: order status
 *             example: Canceled
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           paymentMethod:
 *             type: string
 *             description: payment method
 *             example: local
 *           purposeMeal:
 *             type: string
 *             description: Purpose of the meal
 *             example:
 *           ownParticipants:
 *             type: string
 *             description: Own Participants
 *             example:
 *           nameOtherCompany:
 *             type: string
 *             description: Name of the the other company
 *             example:
 *           otherParticipants:
 *             type: string
 *             description: Other Participants
 *             example:
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: 5000
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *       itemVacantSeatResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 62412a2f5918d1f7fbb11d46
 *           type:
 *             type: string
 *             description: type
 *             example: Private
 *           seatName:
 *             type: string
 *             description: seat name
 *             example: seat vip
 *           seatImage:
 *             type: string
 *             description: seat image
 *             example: 'https://vacantseat-1.jpg'
 *           timeLimit:
 *             type: number
 *             description: Maximum time a seat can be used
 *             example: 2
 *           restaurantId:
 *             type: string
 *             description: restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           numberOfPeopleAccepted:
 *             type: number
 *             description: number Of People Accepted
 *             example: 50
 *           receptionStartTime:
 *             type: string
 *             description: reception Start Time
 *             example: 09:00
 *           receptionEndTime:
 *             type: string
 *             description: reception End Time
 *             example: 21:00
 *           designatedCourse:
 *             type: string
 *             description: designated Course
 *             example: 624a6e09b41c154b6195b3d3
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       itemCompanyWideUsageInfoResponse:
 *         type: object
 *         properties:
 *           year-month:
 *             type: object
 *             properties:
 *                numberEmployeeUsed:
 *                    type: number
 *                    description: number Employee Used
 *                    example: 7
 *                totalDiscountAmount:
 *                    type: number
 *                    description: total Discount Amount
 *                    example: 5000
 *                totalUsageAmount:
 *                    type: number
 *                    description: total Usage Amount
 *                    example: 10000
 *                utilizationRate:
 *                    type: number
 *                    description: utilization Rate
 *                    example: 4,34
 *
 *       itemQuestionnaireResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254f1fdb3aa7d50776ef3f9
 *           reservationId:
 *             type: string
 *             description: The reservation id
 *             example: 6254f1fdb3aa7d50776ef3f5
 *           employeeId:
 *             type: string
 *             description: The employee id
 *             example: 6254f1fdb3aa7d50776ef3f2
 *           restaurantId:
 *             type: string
 *             description: The restaurant id
 *             example: 6254f1fdb3aa7d50776ef3f1
 *           companyId:
 *             type: string
 *             description: The company id
 *             example: 6254f1fdb3aa7d50776ef3f7
 *           recommendation:
 *             type: number
 *             description: The recommendation
 *             example: 9
 *           atmosphere:
 *             type: number
 *             description: The atmosphere
 *             example: 5
 *           privacy:
 *             type: number
 *             description: The privacy
 *             example: 4
 *           staffManners:
 *             type: number
 *             description: The staffManners
 *             example: 3
 *           staffAttentiveness:
 *             type: number
 *             description: The staffAttentiveness
 *             example: 3
 *           foodQuantity:
 *             type: number
 *             description: The foodQuantity
 *             example: 5
 *           foodLevel:
 *             type: number
 *             description: The foodLevel
 *             example: 3
 *           mainGuestAge:
 *             type: number
 *             description: The mainGuestAge
 *             example: 30
 *           understandingGuestLevel:
 *             type: number
 *             description: The understandingGuestLevel
 *             example: 4
 *           meetingFrequency:
 *             type: number
 *             description: The meetingFrequency
 *             example: 3
 *           rating:
 *             type: number
 *             description: The rating
 *             example: 1
 *           feedback:
 *             type: string
 *             description: The feedback
 *             example: good
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *       userViewProfile:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                  $ref: '#/components/responses/itemUserResponse'
 *       itemUserResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: _id.
 *             example: 6189d2fb9f97f2cc973ad5b2
 *           email:
 *             type: string
 *             description: The email.
 *             example: demo@dev.local
 *           status:
 *             type: string
 *             description: status
 *             example: inviting
 *           role:
 *             type: string
 *             example: company
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *
 *       addRestaurantResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemRestaurantResponse'
 *       editRestaurantResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemRestaurantResponse'
 *       detailRestaurantResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemRestaurantResponse'
 *       deleteRestaurantResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemRestaurantResponse'
 *       listRestaurantResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemRestaurantResponse'
 *                     - $ref: '#/components/responses/itemRestaurantResponse'
 *                     - $ref: '#/components/responses/itemRestaurantResponse'
 *       addCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCompanyResponse'
 *       listCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *       detailCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCompanyResponse'
 *       editCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCompanyResponse'
 *       deleteCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCompanyResponse'
 *       listVacantSeatResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemVacantSeatResponse'
 *                     - $ref: '#/components/responses/itemVacantSeatResponse'
 *                     - $ref: '#/components/responses/itemVacantSeatResponse'
 *       addVacantSeatResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemVacantSeatResponse'
 *       editVacantSeatResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemVacantSeatResponse'
 *       paginationResponse:
 *         type: object
 *         properties:
 *           total:
 *             type: number
 *             description: total all rows
 *             example: 100
 *           page:
 *             type: number
 *             description: current page
 *             example: 1
 *           limit:
 *             type: number
 *             description: limit of show data in page
 *             example: 20
 *           lastPage:
 *             type: number
 *             description: total number of all pages
 *             example: 15
 *       verifyEmailProfile:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *       Error:
 *         properties:
 *           data:
 *             type: object
 *           error:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *               message:
 *
 *       listEmployeesResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemEmployeeResponse'
 *                     - $ref: '#/components/responses/itemEmployeeResponse'
 *                     - $ref: '#/components/responses/itemEmployeeResponse'
 *
 *       deleteEmployeeResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemEmployeeResponse'
 *
 *       editEmployeeResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemEmployeeResponse'
 *
 *       detailEmployeeResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemEmployeeResponse'
 *
 *       employeeImportCsv:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *                   results:
 *                     type: object
 *                     example: listError | true
 *       addCourseResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCourseResponse'
 *       listCourseResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCourseResponse'
 *                     - $ref: '#/components/responses/itemCourseResponse'
 *                     - $ref: '#/components/responses/itemCourseResponse'
 *       detailCourseResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCourseResponse'
 *       editCourseResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCourseResponse'
 *       deleteCourseResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCourseResponse'
 *       addCommonMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCommonMenuResponse'
 *       listCommonMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCommonMenuResponse'
 *                     - $ref: '#/components/responses/itemCommonMenuResponse'
 *                     - $ref: '#/components/responses/itemCommonMenuResponse'
 *       detailCommonMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCommonMenuResponse'
 *       editCommonMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCommonMenuResponse'
 *       deleteCommonMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemCommonMenuResponse'
 *       addDrinkMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemDrinkMenuResponse'
 *       listDrinkMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemDrinkMenuResponse'
 *                     - $ref: '#/components/responses/itemDrinkMenuResponse'
 *                     - $ref: '#/components/responses/itemDrinkMenuResponse'
 *       detailDrinkMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemDrinkMenuResponse'
 *       editDrinkMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemDrinkMenuResponse'
 *       deleteDrinkMenuResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemDrinkMenuResponse'
 *       addReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemReservationResponse'
 *       listReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *       listCompanyEmployeeUsageResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               other:
 *                 type: object
 *                 properties:
 *                   sum_numberOfVisitors:
 *                     type: number
 *                     description: sum number Of visitors
 *                     example: 50
 *                   sum_usage_amount:
 *                     type: number
 *                     description: sum usage amount
 *                     example: 68300
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCompanyEmployeeUsageResponse'
 *                     - $ref: '#/components/responses/itemCompanyEmployeeUsageResponse'
 *                     - $ref: '#/components/responses/itemCompanyEmployeeUsageResponse'
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *
 *       listUsageInfoEmployeeResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemReservationEmployeeRelationshipResponse'
 *                     - $ref: '#/components/responses/itemReservationEmployeeRelationshipResponse'
 *                     - $ref: '#/components/responses/itemReservationEmployeeRelationshipResponse'
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *
 *       detailReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemReservationResponse'
 *       editReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemReservationResponse'
 *       changeStatusReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemReservationChangeStatusResponse'
 *       changeAmountReservationResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemReservationChangeAmountResponse'
 *       changeEmailUserResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   result:
 *                     type: boolean
 *                     example: true
 *       getCompanyWideUsageInfoResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCompanyWideUsageInfoResponse'
 *                     - $ref: '#/components/responses/itemCompanyWideUsageInfoResponse'
 *                     - $ref: '#/components/responses/itemCompanyWideUsageInfoResponse'
 *
 *       itemReservationEmployeeRelationshipResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254fe2dd53e8daaf16ec0d5
 *           reservationDate:
 *             type: date
 *             description: The reservation date
 *             example: 2022-04-15 11:30:00
 *           employeeName:
 *             type: string
 *             description: The employeeName name (id)
 *             example: 6228186c1f89aedc13292e0e
 *           restaurantId:
 *             type: string
 *             description: The restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           visitingDate:
 *             type: string
 *             description: visiting date
 *             example: 2022-01-04T17:00:00.000Z
 *           visitingTime:
 *             type: string
 *             description: visiting time
 *             example: 10:00
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           seatType:
 *             type: string
 *             description: Seat type
 *             example: Table
 *           menu:
 *             type: string
 *             description: menu
 *             example: 624a4b1d2a936cac8bb5bfd1
 *           quantity:
 *             type: number
 *             description: The quantity of course
 *             example: 1
 *           orderStatus:
 *             type: string
 *             description: order status
 *             example: Reserved
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           paymentMethod:
 *             type: string
 *             description: payment method
 *             example: local
 *           purposeMeal:
 *             type: string
 *             description: Purpose of the meal
 *             example:
 *           ownParticipants:
 *             type: string
 *             description: Own Participants
 *             example:
 *           nameOtherCompany:
 *             type: string
 *             description: Name of the the other company
 *             example:
 *           otherParticipants:
 *             type: string
 *             description: Other Participants
 *             example:
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: 3500
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *           restaurantInfo:
 *             type: object
 *             properties:
 *               _id:
 *                 type: string
 *                 description: id.
 *                 example: 6254fe2dd53e8daaf16ec0d5
 *               name:
 *                 type: string
 *                 description: The name.
 *                 example: Dummy name
 *               photos:
 *                 type: array
 *                 description: The photos.
 *                 example: [/path/the-place/images1.png, /path/the-place/images2.png]
 *           companyInfo:
 *             type: object
 *             properties:
 *               _id:
 *                 type: string
 *                 description: id.
 *                 example: 6254fe2dd53e8daaf16ec0d5
 *               companyName:
 *                 type: string
 *                 description: The name.
 *                 example: Dummy name
 *
 *       reservationEmployeeFullDetailsWithRelationshipResponse:
 *         type: object
 *         properties:
 *           _id:
 *             type: string
 *             description: id.
 *             example: 6254fe2dd53e8daaf16ec0d5
 *           reservationDate:
 *             type: date
 *             description: The reservation date
 *             example: 2022-04-15 11:30:00
 *           employeeName:
 *             type: string
 *             description: The employeeName name (id)
 *             example: 6228186c1f89aedc13292e0e
 *           restaurantId:
 *             type: string
 *             description: The restaurant Id
 *             example: 623bdc9a24abb345dd931278
 *           visitingDate:
 *             type: string
 *             description: visiting date
 *             example: 2022-01-04T17:00:00.000Z
 *           visitingTime:
 *             type: string
 *             description: visiting time
 *             example: 10:00
 *           numberOfVisitors:
 *             type: string
 *             description: Number of visitors
 *             example: 5
 *           seatType:
 *             type: string
 *             description: Seat type
 *             example: Table
 *           menu:
 *             type: string
 *             description: menu
 *             example: 624a4b1d2a936cac8bb5bfd1
 *           quantity:
 *             type: number
 *             description: The quantity of course
 *             example: 1
 *           orderStatus:
 *             type: string
 *             description: order status
 *             example: Reserved
 *           purpose:
 *             type: string
 *             description: purpose
 *             example: privacy
 *           paymentMethod:
 *             type: string
 *             description: payment method
 *             example: local
 *           purposeMeal:
 *             type: string
 *             description: Purpose of the meal
 *             example:
 *           ownParticipants:
 *             type: string
 *             description: Own Participants
 *             example:
 *           nameOtherCompany:
 *             type: string
 *             description: Name of the the other company
 *             example:
 *           otherParticipants:
 *             type: string
 *             description: Other Participants
 *             example:
 *           usageAmount:
 *             type: number
 *             description: Usage amout
 *             example: 3500
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2022-03-28 10:23:27
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2022-03-28 10:23:27
 *           restaurantInfo:
 *             $ref: '#/components/responses/itemRestaurantResponse'
 *           companyInfo:
 *             $ref: '#/components/responses/itemCompanyResponse'
 *           courseInfo:
 *             $ref: '#/components/responses/itemCourseResponse'
 *       listReservationUsageResultResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *                     - $ref: '#/components/responses/itemCompanyResponse'
 *       listReservationUsageResultByCompanyResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               other:
 *                 type: object
 *                 properties:
 *                   sum_numberOfVisitors:
 *                     type: number
 *                     description: sum number Of visitors
 *                     example: 50
 *                   sum_usage_amount:
 *                     type: number
 *                     description: sum usage amount
 *                     example: 68300
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *                     - $ref: '#/components/responses/itemReservationResponse'
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *
 *       listRestaurantSearchResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemRestaurantSearchResponse'
 *                     - $ref: '#/components/responses/itemRestaurantSearchResponse'
 *                     - $ref: '#/components/responses/itemRestaurantSearchResponse'
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *
 *       itemRestaurantSearchResponse:
 *         type: object
 *         properties:
 *           name:
 *             type: string
 *             description: The name.
 *             example: Dummy name
 *           email:
 *             type: string
 *             description: The email.
 *             example: abc@gmail.com
 *           photos:
 *             type: array
 *             description: The photos.
 *             example: [/path/the-place/images1.png, /path/the-place/images2.png]
 *           profile:
 *             type: string
 *             description: The profile.
 *             example: Dummy profile
 *           area:
 *             type: string
 *             description: The area.
 *             example: Dummy area
 *           prefecture:
 *             type: string
 *             description: The prefecture.
 *             example: Dummy prefecture
 *           city:
 *             type: string
 *             description: The city.
 *             example: Dummy city
 *           address:
 *             type: string
 *             description: The address.
 *             example: Dummy address
 *           building:
 *             type: string
 *             description: The building.
 *             example: Dummy building
 *           nearestStation:
 *             type: string
 *             description: The nearestStation.
 *             example: Dummy nearestStation
 *           phone:
 *             type: string
 *             description: Phone number.
 *             example: "0909112233"
 *           offDay:
 *             type: array
 *             description: The offDay.
 *             example: ['Sat', 'Sun']
 *           budget:
 *             type: number
 *             description: The budget.
 *             example: 100
 *           genre:
 *             type: string
 *             description: The genre.
 *             example: Dummy genre
 *           url:
 *             type: string
 *             description: The url.
 *             example: Dummy url
 *           paymentMethod:
 *             type: string
 *             description: The paymentMethod.
 *             example: Dummy paymentMethod
 *           checkPoint:
 *             type: string
 *             description: The check point.
 *             example: ['個室/和室/洋室/カウンター', 'L字/対面/ソファー']
 *           pickupComment:
 *             type: string
 *             description: The pick up comment.
 *             example: Dummy pick up comment
 *           isDeleted:
 *             type: string
 *             description: The deleted.
 *             example: false
 *           createdAt:
 *             type: string
 *             description: The created at.
 *             example: 2021-11-05 10:20:30
 *           updatedAt:
 *             type: string
 *             description: The updated at.
 *             example: 2021-11-05 10:20:30
 *           deletedAt:
 *             type: string
 *             description: The deleted at.
 *             example: null
 *           favourite:
 *             type: object
 *             example: {
 *                   "_id": "628df0fcbabf789b858f22fe",
 *                   "__v": 0,
 *                   "employeeId": "6256454883c9a4886e03c88d",
 *                   "restaurantId": "62567bf58386fc1731a28751"
 *               }
 *           recommendDate:
 *             type: array
 *             example: [{
 *                       "2022-05-24 00:00:00": {
 *                           "day": "Tue",
 *                           "available": false
 *                       }
 *                   },
 *                   {
 *                       "2022-05-25 00:00:00": {
 *                           "day": "Wed",
 *                           "available": true
 *                       }
 *                   },
 *                   {
 *                       "2022-05-26 00:00:00": {
 *                           "day": "Thu",
 *                           "available": true
 *                       }
 *                   }]
 *
 *       refreshTokenResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                  type: object
 *                  properties:
 *                    employeeId:
 *                      type: string
 *                      example: 618b9549aa80aec95b2570d8
 *                    token:
 *                      type: string
 *                      example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRhbi5waGFtaG9hbmdAZ3Jldm8ubmV0IiwiZW1haWwiOiJ0YW4ucGhhbWhvYW5nQGdyZXZvLm5ldCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNjQwMTM3NzIwLCJleHAiOjE2NDAxNDEzMjB9.sBQNvGOh5Xt-BlXpGaUblEgGfVTOZKh7p5bDRLZtw40
 *                    expiredTime:
 *                      type: string
 *                      example: 2021-12-22 02:48:40
 *                    deviceId:
 *                      type: string
 *                      example: IaKSQ2n6_2021-12-22 01:48:41
 *                    _id:
 *                      type: string
 *                      example: 61c283f9d6d25de2ce9bbae1
 *                    createdAt:
 *                      type: string
 *                      example: 2021-12-22 01:48:41
 *                    updatedAt:
 *                      type: string
 *                      example: 2021-12-22 01:48:41
 *
 *       itemVacantSeatCustomResponse:
 *         type: object
 *         properties:
 *           vacantSeatId:
 *             type: string
 *             description: The vacant seat ID.
 *             example: 628209d98be47fbcc5c1c301
 *           receptionStartTime:
 *             type: string
 *             description: The receptionStartTime.
 *             example: 17:00
 *           designatedCourse:
 *             type: object
 *             description: The designatedCourse.
 *             example: {"$oid":"625f7e903f4d2cd9e8ffd05b"}
 *           restaurantId:
 *             type: string
 *             description: The restaurantId.
 *             example: 627cc0329c711d01f25b0a33
 *           timeLimit:
 *             type: number
 *             description: The timeLimit.
 *             example: 3
 *           type:
 *             type: string
 *             description: The type.
 *             example: Private
 *           numberOfPeopleAccepted:
 *             type: number
 *             description: The numberOfPeopleAccepted.
 *             example: 80
 *
 *       groupAvailableVacantSeatSearchResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *              data:
 *                 type: object
 *                 properties:
 *                    Private:
 *                      type: array
 *                      items:
 *                        oneOf:
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *                    Counter:
 *                      type: array
 *                      items:
 *                        oneOf:
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *                    Table:
 *                      type: array
 *                      items:
 *                        oneOf:
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *                          - $ref: '#/components/responses/itemVacantSeatCustomResponse'
 *
 *       addQuestionnaireResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemQuestionnaireResponse'
 *
 *       listQuestionnaireResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               pagination:
 *                 $ref: '#/components/responses/paginationResponse'
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemQuestionnaireResponse'
 *                     - $ref: '#/components/responses/itemQuestionnaireResponse'
 *                     - $ref: '#/components/responses/itemQuestionnaireResponse'
 *
 *       detailQuestionnaireResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 $ref: '#/components/responses/itemQuestionnaireResponse'
 *
 *       itemRecommendDateResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                  type: object
 *                  properties:
 *                    name:
 *                      type: string
 *                      description: The name.
 *                      example: Dummy name
 *                    email:
 *                      type: string
 *                      description: The email.
 *                      example: abc@gmail.com
 *                    photos:
 *                      type: array
 *                      description: The photos.
 *                      example: [/path/the-place/images1.png, /path/the-place/images2.png]
 *                    profile:
 *                      type: string
 *                      description: The profile.
 *                      example: Dummy profile
 *                    area:
 *                      type: string
 *                      description: The area.
 *                      example: Dummy area
 *                    prefecture:
 *                      type: string
 *                      description: The prefecture.
 *                      example: Dummy prefecture
 *                    city:
 *                      type: string
 *                      description: The city.
 *                      example: Dummy city
 *                    address:
 *                      type: string
 *                      description: The address.
 *                      example: Dummy address
 *                    building:
 *                      type: string
 *                      description: The building.
 *                      example: Dummy building
 *                    nearestStation:
 *                      type: string
 *                      description: The nearestStation.
 *                      example: Dummy nearestStation
 *                    phone:
 *                      type: string
 *                      description: Phone number.
 *                      example: "0909112233"
 *                    offDay:
 *                      type: array
 *                      description: The offDay.
 *                      example: ['Sat', 'Sun']
 *                    budget:
 *                      type: number
 *                      description: The budget.
 *                      example: 100
 *                    genre:
 *                      type: string
 *                      description: The genre.
 *                      example: Dummy genre
 *                    url:
 *                      type: string
 *                      description: The url.
 *                      example: Dummy url
 *                    paymentMethod:
 *                      type: string
 *                      description: The paymentMethod.
 *                      example: Dummy paymentMethod
 *                    checkPoint:
 *                      type: string
 *                      description: The check point.
 *                      example: ['個室/和室/洋室/カウンター', 'L字/対面/ソファー']
 *                    pickupComment:
 *                      type: string
 *                      description: The pick up comment.
 *                      example: Dummy pick up comment
 *                    isDeleted:
 *                      type: string
 *                      description: The deleted.
 *                      example: false
 *                    createdAt:
 *                      type: string
 *                      description: The created at.
 *                      example: 2021-11-05 10:20:30
 *                    updatedAt:
 *                      type: string
 *                      description: The updated at.
 *                      example: 2021-11-05 10:20:30
 *                    deletedAt:
 *                      type: string
 *                      description: The deleted at.
 *                      example: null
 *                    recommendDate:
 *                      type: array
 *                      example: [{
 *                                "2022-05-24 00:00:00": {
 *                                    "day": "Tue",
 *                                    "available": false
 *                                }
 *                            },
 *                            {
 *                                "2022-05-25 00:00:00": {
 *                                    "day": "Wed",
 *                                    "available": true
 *                                }
 *                            },
 *                            {
 *                                "2022-05-26 00:00:00": {
 *                                    "day": "Thu",
 *                                    "available": true
 *                                }
 *                            }]
 *
 *       listBookingTimeAvailableResponse:
 *         properties:
 *           payload:
 *             type: object
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   oneOf:
 *                     - $ref: '#/components/responses/itemBookingTimeAvailableResponse'
 *                     - $ref: '#/components/responses/itemBookingTimeAvailableResponse'
 *                     - $ref: '#/components/responses/itemBookingTimeAvailableResponse'
 *
 *       itemBookingTimeAvailableResponse:
 *         type: object
 *         properties:
 *           time:
 *             type: string
 *             example: 12:00
 *           more:
 *             type: array
 *             example: [{
 *                     "_id": "628b3ce8ade1925aef5c3dd0",
 *                     "designatedCourse": "625f7e903f4d2cd9e8ffd05b",
 *                     "numberOfPeopleAccepted": 82,
 *                     "numberOfVacantSeat": 82,
 *                     "receptionEndTime": "14:00",
 *                     "receptionStartTime": "12:00",
 *                     "restaurantId": "627cc04b35a07e7751eedcc8",
 *                     "timeLimit": 3,
 *                     "type": "Private",
 *                     "isDeleted": false,
 *                     "updatedAt": "2022-05-31T04:29:17.178Z",
 *                     "deletedAt": null,
 *                     "seatImage": "https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1655952347696_sushi-rei.jpeg_thumb.jpg"
 *                 }, {
 *                     "_id": "628b3ce8ade1925aef5c3dd0",
 *                     "designatedCourse": "625f7e903f4d2cd9e8ffd05b",
 *                     "numberOfPeopleAccepted": 82,
 *                     "numberOfVacantSeat": 82,
 *                     "receptionEndTime": "14:00",
 *                     "receptionStartTime": "12:00",
 *                     "restaurantId": "627cc04b35a07e7751eedcc8",
 *                     "timeLimit": 3,
 *                     "type": "Private",
 *                     "isDeleted": false,
 *                     "updatedAt": "2022-05-31T04:29:17.178Z",
 *                     "deletedAt": null,
 *                     "seatImage": "https://s3.ap-northeast-1.amazonaws.com/development-theplace-server-default/image-upload/1655952347696_sushi-rei.jpeg_thumb.jpg"
 *                 }]
 */
