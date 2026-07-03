import { Request, Response, NextFunction } from "express";
import { SessionInterface } from "./user.middleware.js"; 
import { UserRole } from "../utils/Role.js";

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    
    // Type cast karun session bgha
    const sessionReq = req as SessionInterface;

    if (!sessionReq.session) {
      return res.status(401).json({ success: false, message: "Unauthenticated." });
    }

    if (!allowedRoles.includes(sessionReq.session.role as UserRole)) {
      return res.status(403).json({ 
        success: false,
        message: `Access Denied: Role '${sessionReq.session.role}' is not allowed.` 
      });
    }

    next();
  };
};