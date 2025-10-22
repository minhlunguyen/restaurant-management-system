import { Schema, model } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'Users'

//define the interface for the model
export interface UserModel extends Document {
  id: string
  role: string
  name: string
  email: string
  password: string
  status: string
  resetToken: string
  resetTokenExpired: Date
  verifyToken: string
  invite_id: string
  deleted_at: Date
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const UserSchema = new Schema(
  {
    role: { type: String },
    name: { type: String },
    email: { type: String, required: true },
    password: { type: String, required: true },
    resetToken: { type: String },
    resetTokenExpired: { type: Date },
    verifyToken: { type: String },
    status: { type: String },
    invite_id: { type: String },
    deleted_at: { type: Date }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
UserSchema.plugin(softDeletePlugin)
//Make model has type is interface and schema
export default model<UserModel, SoftDeleteModel<UserModel>>(tableName, UserSchema)
