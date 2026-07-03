import mongoose, { model, Schema } from "mongoose";

const ReviewSchema = new Schema({
     studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
     },
     teacherProfileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TeacherProfile",
        required: true
     },
     rating: {
         type: Number,
         required: true,
         min: 1,
         max: 5
     },
     reviewText: {
        type: String,
        required: true,
        trim: true
     }
},{timestamps: true})

const ReviewModel = model('Reviews',ReviewSchema)

export default ReviewModel