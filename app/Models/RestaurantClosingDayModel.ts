import { Schema, model, ObjectId } from '@ioc:Mongoose'

//define table name in database
const tableName: string = 'restaurant_closing_days'

//define the interface for the model
export interface RestaurantClosingDayModel {
  restaurantId: ObjectId
  singleDate: any
  rangeDate: any
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const RestaurantClosingDaySchema = new Schema<RestaurantClosingDayModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true },
    singleDate: { type: Array },
    rangeDate: { type: Array }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
export default model<RestaurantClosingDayModel>(tableName, RestaurantClosingDaySchema)
