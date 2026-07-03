import { Router } from "express";
import { createthis, getSession, Login, signup, updateStudent } from "../controller/user.controller.js";
import UserMiddleware from "../middleware/user.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { UserRole } from "../utils/Role.js";


const UserRouter = Router()

UserRouter.post("/signup",signup)
UserRouter.post("/login",Login)
UserRouter.get(
  "/create", 
  UserMiddleware, // 1. Pahile login check kara (req.session set karel)
  authorizeRoles(UserRole.STUDENT), 
  createthis
);
UserRouter.get("/session",getSession)
UserRouter.put("/student/profile",UserMiddleware,authorizeRoles(UserRole.STUDENT),updateStudent)

export default UserRouter
 