import { Schema, model } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'Restaurants'

//define the interface for the model
export interface RestaurantModel extends Document {
  name: string
  profile: string
  email: string
  area: string
  purpose: any
  nearestStation: string
  prefecture: string
  city: string
  address: string
  building: string
  phone: string
  offDayText: string
  openingHours: string
  genre: any
  dayBudgetMin: number
  dayBudgetMax: number
  nightBudgetMin: number
  nightBudgetMax: number
  photos: any
  videos: any
  url: string
  paymentMethod: string
  checkPoint: any
  pickupComment: string
  evaluationPoint: number
  isActivated: boolean
  googleMap: any
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const RestaurantSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    name: { type: String, required: true },
    profile: { type: String },
    email: { type: String, required: true },
    area: { type: String },
    purpose: { type: Array },
    nearestStation: { type: String },
    prefecture: { type: String },
    city: { type: String },
    address: { type: String },
    building: { type: String },
    phone: { type: String },
    offDayText: { type: String },
    openingHours: { type: String },
    genre: { type: String },
    dayBudgetMin: { type: Number },
    dayBudgetMax: { type: Number },
    nightBudgetMin: { type: Number },
    nightBudgetMax: { type: Number },
    photos: { type: Array },
    videos: { type: Array },
    url: { type: String },
    paymentMethod: { type: String },
    checkPoint: { type: Array },
    pickupComment: { type: String },
    evaluationPoint: { type: Number },
    isActivated: { type: Boolean },
    googleMap: { type: Schema.Types.Mixed, required: false }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
RestaurantSchema.plugin(softDeletePlugin)

//Make model has type is interface and schema
export default model<RestaurantModel, SoftDeleteModel<RestaurantModel>>(tableName, RestaurantSchema)
