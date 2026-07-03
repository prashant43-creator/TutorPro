import { NextFunction, Request, Response } from "express";
import { PayloadInterface } from "../interface/user.interface.js";
import jwt, { JwtPayload } from 'jsonwebtoken';

// 1. He Interface tech theva, pan ithe Request la extend karu naka direct, fakt custom block banva
export interface SessionInterface extends Request {
  session: PayloadInterface;
}

// 2. Ithe parameters madhye standard Express chi 'Request' vapra, jyamule Router la raag yenar nahi
const UserMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const accessToken = req.cookies?.accessToken; // Optional chaining wrapper sathi safer ahe

    if (!accessToken) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }

    const payload = jwt.verify(accessToken, process.env.AUTH_SECRET!) as JwtPayload;
    
    // 3. Type Casting (req as any kiwa req as SessionInterface)
    // Hya mule Express cha router pan khush rahil ani tula autocomplete pan bhetel
    (req as SessionInterface).session = {
        id: payload.id,
        email: payload.email,
        mobile: payload.mobile,
        fullname: payload.fullname,
        role: payload.role
    };

    next();
    
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default UserMiddleware;

"Explain this code logic step by step to me like I am 5."