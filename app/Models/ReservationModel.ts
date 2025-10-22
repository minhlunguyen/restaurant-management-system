import { Schema, model, ObjectId } from '@ioc:Mongoose'

//define table name in database
const tableName: string = 'Reservation'

//define the interface for the model
export interface ReservationModel {
  reservationDate: Date
  employeeName: ObjectId
  restaurantId: ObjectId
  companyId: ObjectId
  billId: ObjectId
  billCompanyId: ObjectId
  visitingDate: Date
  paymentDate: Date
  visitingTime: String
  numberOfVisitors: Number
  seatType: String
  menu: ObjectId
  quantity: Number
  orderStatus: String
  purpose: String
  paymentMethod: String
  purposeMeal: String
  ownParticipants: String
  nameOtherCompany: String
  otherParticipants: String
  usageAmount: Number
  bookingInfo: any
  vacantSeatInfo: any
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const ReservationSchema = new Schema<ReservationModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    reservationDate: { type: Date, required: true },
    employeeName: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    billId: { type: Schema.Types.ObjectId, ref: 'Bill', required: false },
    billCompanyId: { type: Schema.Types.ObjectId, ref: 'BillCompany', required: false },
    visitingDate: { type: Date, required: true },
    paymentDate: { type: Date },
    visitingTime: { type: String, required: true },
    numberOfVisitors: { type: Number, required: true },
    seatType: { type: String, required: false },
    menu: { type: Schema.Types.ObjectId, ref: 'Course', required: false },
    quantity: { type: Number, default: 1 },
    orderStatus: { type: String, required: true },
    purpose: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    purposeMeal: { type: String, required: false },
    ownParticipants: { type: String, required: false },
    nameOtherCompany: { type: String, required: false },
    otherParticipants: { type: String, required: false },
    usageAmount: { type: Number, required: false },
    bookingInfo: { type: Schema.Types.Mixed, required: false },
    vacantSeatInfo: { type: Schema.Types.Mixed, required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
export default model<ReservationModel>(tableName, ReservationSchema)
