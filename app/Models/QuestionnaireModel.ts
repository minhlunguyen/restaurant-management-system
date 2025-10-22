import { Schema, model, ObjectId } from '@ioc:Mongoose'

//define table name in database
const tableName: string = 'questionnaires'

//define the interface for the model
export interface QuestionnaireModel {
  reservationId: ObjectId
  employeeId: ObjectId
  restaurantId: ObjectId
  companyId: ObjectId
  recommendation: number
  atmosphere: number
  privacy: number
  staffManners: number
  staffAttentiveness: number
  foodQuantity: number
  foodLevel: number
  mainGuestAge: number
  understandingGuestLevel: number
  meetingFrequency: number
  rating: number
  feedback: string
  visitingDate: Date
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const QuestionnaireSchema = new Schema<QuestionnaireModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    reservationId: { type: Schema.Types.ObjectId, ref: 'Reservation' },
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    recommendation: { type: Number, required: true },
    atmosphere: { type: Number, required: true },
    privacy: { type: Number, required: true },
    staffManners: { type: Number, required: true },
    staffAttentiveness: { type: Number, required: true },
    foodQuantity: { type: Number, required: true },
    foodLevel: { type: Number, required: true },
    mainGuestAge: { type: Number, required: true },
    understandingGuestLevel: { type: Number, required: true },
    meetingFrequency: { type: Number, required: true },
    rating: { type: Number, required: true },
    feedback: { type: String },
    visitingDate: { type: Date, required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
export default model<QuestionnaireModel>(tableName, QuestionnaireSchema)
