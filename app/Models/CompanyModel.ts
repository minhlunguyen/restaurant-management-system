import { Schema, model } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'Company'

//define the interface for the model
export interface CompanyModel extends Document {
  companyName: string
  companyHp: string
  presidentName: string
  companyOperator: string
  companyOperatorEmail: string
  billManager: string
  memo: string
  numberOfEmployees: number
  industry: any
  headOffice: string
  tabPaymentMethod: boolean
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const CompanySchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    companyName: { type: String, required: true },
    companyHp: { type: String, required: true },
    presidentName: { type: String, required: true },
    companyOperator: { type: String, required: true },
    companyOperatorEmail: { type: String, required: true },
    billManager: { type: String, required: true },
    memo: { type: String, required: true },
    numberOfEmployees: { type: Number, required: true },
    industry: { type: Array, required: true },
    headOffice: { type: String, required: true },
    tabPaymentMethod: { type: Boolean, default: false }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
CompanySchema.plugin(softDeletePlugin)

//Make model has type is interface and schema
export default model<CompanyModel, SoftDeleteModel<CompanyModel>>(tableName, CompanySchema)
