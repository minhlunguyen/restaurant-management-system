import { Schema, model, ObjectId } from '@ioc:Mongoose'
import { Document } from 'mongoose'
import { softDeletePlugin, SoftDeleteModel } from 'soft-delete-plugin-mongoose'

//define table name in database
const tableName: string = 'Course'

//define the interface for the model
export interface CourseModel extends Document {
  courseName: string
  openBar: string
  coursePrice: number
  courseDetail: string
  courseImage: any
  note: string
  restaurantId: ObjectId
}

//Make schema for model, the Schema has type is the interface
/* Note : Schema and interface can have differ the fields. The field maybe exits in the interface But they don't need to
  exits in the Schema.
 */
const CourseSchema = new Schema(
  {
    //define name is String and required. Please prefer more mongoose doc about schema
    courseName: { type: String, required: true },
    openBar: { type: String, required: true },
    coursePrice: { type: Number, required: true },
    courseDetail: { type: String, required: true },
    courseImage: { type: Array, required: true },
    note: { type: String, required: false },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurants', required: true }
  },
  // This config timestamps : true , The mongoose will auto add 2 columns : createdAt, updatedAt in the the table
  { timestamps: true }
)
//Make model has type is interface and schema
CourseSchema.plugin(softDeletePlugin)
//Make model has type is interface and schema
export default model<CourseModel, SoftDeleteModel<CourseModel>>(tableName, CourseSchema)
