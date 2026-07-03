import mongoose, { model, Schema } from "mongoose";

const BookingSchema = new Schema({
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
     subject: {
         type: String,
         required: true
     },
     slot: {
        type: String,
        required: true
     },
     status: {
        type: String,
        enum: ['pending','approved','cancelled'],
        default: 'pending'
     }
},{timestamps: true})

const BookingModel = model('Booking',BookingSchema)

export default BookingModel