import { Router } from "express";
import { addReview, adminDeleteTeacherProfile, getAdminStats, getAllTeachers, getFilteredTeachers, getStudentBookings, getTeacherAnalytics, getTeacherBooking, getTeacherProfile, getTeacherReviews, SearchTeachers, tutor, udpateBookingStatus, updateTeacherProfile } from "../controller/tutor.controller.js";
import UserMiddleware from "../middleware/user.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { UserRole } from "../utils/Role.js";

const TutorRouter = Router()

TutorRouter.post("/profile",UserMiddleware,authorizeRoles(UserRole.TEACHER),tutor) // teacher sathi
TutorRouter.get("/All-tutors",UserMiddleware,getAllTeachers) // student sathi
TutorRouter.get("/profile",UserMiddleware,authorizeRoles(UserRole.TEACHER),getTeacherProfile) //student sathi 

TutorRouter.get("/search",UserMiddleware,SearchTeachers) // student
TutorRouter.get("/bookings",UserMiddleware,authorizeRoles(UserRole.TEACHER),getTeacherBooking) //teacher sathi
TutorRouter.put("/status/:id",UserMiddleware,authorizeRoles(UserRole.TEACHER),udpateBookingStatus) //teacher sathi
TutorRouter.get("/student/bookings",UserMiddleware,authorizeRoles(UserRole.STUDENT),getStudentBookings) // student sathi
TutorRouter.post("/review",UserMiddleware,authorizeRoles(UserRole.STUDENT),addReview) // student sathi
TutorRouter.get("/review/teacher/:teacherProfileId",UserMiddleware,getTeacherReviews) // public student




TutorRouter.get("/analytics",UserMiddleware,authorizeRoles(UserRole.TEACHER),

getTeacherAnalytics) //teacher sathi
TutorRouter.get("/filter",UserMiddleware,getFilteredTeachers) // student

TutorRouter.put("/profile/update",UserMiddleware,authorizeRoles(UserRole.TEACHER),updateTeacherProfile) //teacher
TutorRouter.get("/admin/stats",UserMiddleware,authorizeRoles(UserRole.ADMIN),getAdminStats)
TutorRouter.get("/admin/teacher/:id",UserMiddleware,authorizeRoles(UserRole.ADMIN),adminDeleteTeacherProfile)
// TutorRouter.put("/student/profile",UserMiddleware,authorizeRoles(UserRole.STUDENT),updateStudent)


export default TutorRouter