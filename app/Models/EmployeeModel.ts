import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import Config from '@ioc:Adonis/Core/Config'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'Employee'

//define the interface for the model
export interface EmployeeModel extends Document {
  firstName: string
  lastName: string
  email: string
  password: string
  employeeId: number
  employeeStatus: string
  jobTitle: string
  status: string
  gender: number
  dayOfBirth: Date
  phone: string
  location: string
  companyId: ObjectId
  resetToken: string
  resetTokenExpired: Date
  refreshToken: string
  verifyToken: string
  sentEmail: number
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const EmployeeSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, required: true },
    password: { type: String },
    employeeId: { type: Number },
    employeeStatus: { type: String },
    jobTitle: { type: String },
    status: { type: String, default: Config.get('constant.employee.STATUS.INVITING') },
    gender: { type: Number },
    dayOfBirth: { type: Date },
    phone: { type: String },
    location: { type: String },
    companyId: { type: Schema.Types.ObjectId, ref: 'Users', required: true },
    resetToken: { type: String },
    resetTokenExpired: { type: Date },
    refreshToken: { type: String },
    verifyToken: { type: String },
    sentEmail: { type: Number, default: Config.get('constant.employee.SENT_EMAIL.SENT') }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
EmployeeSchema.plugin(softDeletePlugin)

//Make model has type is interface and schema
export default model<EmployeeModel, SoftDeleteModel<EmployeeModel>>(tableName, EmployeeSchema)
