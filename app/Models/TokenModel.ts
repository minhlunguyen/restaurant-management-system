import { Schema, model, ObjectId } from '@ioc:Mongoose'
// import mongoosePaginate from "mongoose-paginate";

//define table name in database
const tableName: string = 'Token'

//define the interface for the model
export interface TokenModel {
  employeeId: ObjectId
  token: string
  expiredTime: Date
  deviceId: string
}

const TokenSchema = new Schema<TokenModel>(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
    token: { type: String, required: true },
    expiredTime: { type: Date },
    deviceId: { type: String }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
// TokenSchema.plugin(mongoosePaginate);
//Make model has type is interface and schema
export default model<TokenModel>(tableName, TokenSchema)
