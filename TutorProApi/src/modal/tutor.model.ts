import mongoose, { model, Schema } from "mongoose";
import bcrypt from "bcrypt"
import { UserRole } from "../utils/Role.js";
import { user } from "../interface/user.interface.js";



const TutorProfileSchema = new Schema({
     userId: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
     },
     subject: {
        type: String,
        required: true,
        trim: true
     },
     experience: {
         type: Number,
         required: true,
         default: 0
     },
     availableSlots: {
        type: [String],
        default: []
     },
     price: {
        type: Number,
        required: true
     },
     language: {
        type: String,
        required: true
     }
},{timestamps: true})

const TutorModel = model('TeacherProfile',TutorProfileSchema)

export default TutorModel