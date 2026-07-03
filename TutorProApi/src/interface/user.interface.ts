import mongoose, { Document } from "mongoose";
import { UserRole } from "../utils/Role.js";

export interface user extends Document {
    fullname: String,
    email: String
    mobile: String,
    password: String
    refreshToken: String
    Expiry: Date
    role: UserRole
}

export interface PayloadInterface {
      id: mongoose.Types.ObjectId
      fullname: String
      email: String
      mobile: String
      role: String
}