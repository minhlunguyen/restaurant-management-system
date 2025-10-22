import { Schema, model, ObjectId } from '@ioc:Mongoose'

//define table name in database
const tableName: string = 'favourites'

//define the interface for the model
export interface FavouriteModel {
  employeeId: ObjectId
  restaurantId: ObjectId
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const FavouriteSchema = new Schema<FavouriteModel>(
  {
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: false }
)
//Make model has type is interface and schema
export default model<FavouriteModel>(tableName, FavouriteSchema)
