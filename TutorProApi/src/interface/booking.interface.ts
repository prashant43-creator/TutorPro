import mongoose, { Document } from "mongoose";

export interface Booking extends Document {
     studentId: mongoose.Types.ObjectId
     teacherProfileId: mongoose.Types.ObjectId
     subject: string
     slot: string
     status: "pending" | "approved" | "cancelled"
}