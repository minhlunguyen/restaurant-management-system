import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'DrinkMenu'

//define the interface for the model
export interface DrinkMenuModel extends Document {
  category: string
  drinkName: string
  drinkPrice: number
  restaurantId: ObjectId
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const DrinkMenuSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    category: { type: String, required: true },
    drinkName: { type: String, required: true },
    drinkPrice: { type: Number, required: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
DrinkMenuSchema.plugin(softDeletePlugin)
//Make model has type is interface and schema
export default model<DrinkMenuModel, SoftDeleteModel<DrinkMenuModel>>(tableName, DrinkMenuSchema)
