import { Request, Response } from "express";
import { SessionInterface } from "../middleware/user.middleware.js";
import BookingModel from "../modal/booking.model.js";

export const CreateBookingRequest = async (req: Request, res: Response) => {
  try {
      const sessionReq = req as SessionInterface
      const {teacherProfileId,subject,slot} = req.body
      const studentId = sessionReq.session.id

      const newBooking = await BookingModel.create({
        studentId,
        teacherProfileId,
        subject,
        slot
      })

    return res.json({ 
        message: 'Booking Request Send Succesfully',
        booking: newBooking
     });
     
  } catch (err) {
    console.log(err);
  }
};