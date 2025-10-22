import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'CommonMenu'

//define the interface for the model
export interface CommonMenuModel extends Document {
  menuName: string
  menuDetail: string
  menuPrice: number
  restaurantId: ObjectId
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const CommonMenuSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    menuName: { type: String, required: true },
    menuPrice: { type: Number, required: true },
    menuDetail: { type: String, required: false },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
CommonMenuSchema.plugin(softDeletePlugin)
//Make model has type is interface and schema
export default model<CommonMenuModel, SoftDeleteModel<CommonMenuModel>>(tableName, CommonMenuSchema)
