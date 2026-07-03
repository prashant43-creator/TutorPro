import { Router } from "express";
import { CreateBookingRequest } from "../controller/booking.controller.js";
import UserMiddleware from "../middleware/user.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { UserRole } from "../utils/Role.js";

const BookingRouter = Router()

BookingRouter.post("/create",UserMiddleware,authorizeRoles(UserRole.STUDENT),CreateBookingRequest)


export default BookingRouter