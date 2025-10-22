import { Schema, model } from '@ioc:Mongoose'
// import mongoosePaginate from "mongoose-paginate";

//define table name in database
const tableName: string = 'CronTab'

//define the interface for the model
export interface CronTabModel {
  cronName: string
}

const CronTabSchema = new Schema<CronTabModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    cronName: { type: String, required: true, unique: true, index: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
// TokenSchema.plugin(mongoosePaginate);
//Make model has type is interface and schema
export default model<CronTabModel>(tableName, CronTabSchema)
