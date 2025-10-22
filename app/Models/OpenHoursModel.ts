import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'

//define table name in database
const tableName: string = 'restaurant_open_hours'

//define the interface for the model
export interface OpenHoursModel extends Document {
  restaurantId: ObjectId

  sunday: boolean
  sundayStartTime: string
  sundayEndTime: string

  monday: boolean
  mondayStartTime: string
  mondayEndTime: string

  tuesday: boolean
  tuesdayStartTime: string
  tuesdayEndTime: string

  wednesday: boolean
  wednesdayStartTime: string
  wednesdayEndTime: string

  thursday: boolean
  thursdayStartTime: string
  thursdayEndTime: string

  friday: boolean
  fridayStartTime: string
  fridayEndTime: string

  saturday: boolean
  saturdayStartTime: string
  saturdayEndTime: string
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const OpenHoursSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants' },

    sunday: { type: Boolean, default: true },
    sundayStartTime: { type: String, default: '00:00' },
    sundayEndTime: { type: String, default: '23:30' },

    monday: { type: Boolean, default: true },
    mondayStartTime: { type: String, default: '00:00' },
    mondayEndTime: { type: String, default: '23:30' },

    tuesday: { type: Boolean, default: true },
    tuesdayStartTime: { type: String, default: '00:00' },
    tuesdayEndTime: { type: String, default: '23:30' },

    wednesday: { type: Boolean, default: true },
    wednesdayStartTime: { type: String, default: '00:00' },
    wednesdayEndTime: { type: String, default: '23:30' },

    thursday: { type: Boolean, default: true },
    thursdayStartTime: { type: String, default: '00:00' },
    thursdayEndTime: { type: String, default: '23:30' },

    friday: { type: Boolean, default: true },
    fridayStartTime: { type: String, default: '00:00' },
    fridayEndTime: { type: String, default: '23:30' },

    saturday: { type: Boolean, default: true },
    saturdayStartTime: { type: String, default: '00:00' },
    saturdayEndTime: { type: String, default: '23:30' }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
export default model<OpenHoursModel>(tableName, OpenHoursSchema)
