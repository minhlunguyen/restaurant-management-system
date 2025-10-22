import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import Config from '@ioc:Adonis/Core/Config'

//define table name in database
const tableName: string = 'vacant_seats'

//define the interface for the model
export interface VacantSeatModel extends Document {
  type: string
  restaurantId: ObjectId
  numberOfPeopleAccepted: number
  receptionStartTime: string
  seatName: string
  receptionEndTime: string
  designatedCourse: ObjectId
  timeLimit: number
  seatImage: string
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const VacantSeatSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    type: { type: String, required: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants' },
    numberOfPeopleAccepted: { type: Number, required: true },
    receptionStartTime: { type: String, required: true },
    seatName: { type: String, required: true },
    receptionEndTime: { type: String, required: true },
    designatedCourse: { type: Schema.Types.ObjectId, ref: 'Course' },
    timeLimit: { type: Number, default: Config.get('constant.VACANT_SEAT.TIME_LIMIT') },
    seatImage: { type: String, required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)

//Make model has type is interface and schema
export default model<VacantSeatModel>(tableName, VacantSeatSchema)
