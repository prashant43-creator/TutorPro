import mongoose, { model, Schema } from "mongoose";
import bcrypt from "bcrypt"
import { UserRole } from "../utils/Role.js";
import { user } from "../interface/user.interface.js";



const UserSchema = new Schema({
     fullname: {
        type: String,
        required: true,
        trim: true
     },
     email: {
        type: String,
        required: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Invalid email'
        ],
        trim: true
     },
     mobile: {
         type: String,
         required: true
     },
     password: {
        type: String,
        required: true
     },
     refreshToken: {
        type: String
     },
     expiry: {
        type: Date
     },
     role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.STUDENT
     }
},{timestamps: true})

UserSchema.pre("save", async function(){
    this.password = await bcrypt.hash(this.password.toString(),12)
})

UserSchema.pre('save',function(){
    this.refreshToken = null
    this.expiry = null
})

const UserModel = model<user>('User',UserSchema)

export default UserModel