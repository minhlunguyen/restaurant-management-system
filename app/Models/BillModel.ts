import { Schema, model, ObjectId } from '@ioc:Mongoose'

//define table name in database
const tableName: string = 'bill'

//define the interface for the model
export interface BillModel {
  monthBill: string
  restaurantId: ObjectId
  totalUsageAmount: number
  status: string
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const BillSchema = new Schema<BillModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    monthBill: { type: String, required: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true },
    totalUsageAmount: { type: Number, required: true },
    status: { type: String, required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
export default model<BillModel>(tableName, BillSchema)
