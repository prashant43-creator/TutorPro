import { Request, Response } from "express";
import UserModel from "../modal/user.model.js";
import bcrypt from 'bcrypt'
import jwt, { JwtPayload } from 'jsonwebtoken'
import { PayloadInterface } from "../interface/user.interface.js";
import {v4 as uuid} from 'uuid'
import moment from "moment";
import { SessionInterface } from "../middleware/user.middleware.js";

const accessTokenExpiry = '7d'
const tenMinuteInMs = (7*24*60*60)*1000
const sevenDaysInMs = (7*24*60*60)*1000

type TokenType = "at" | "rt"

const generateToken = (payload: PayloadInterface)=>{
    const accessToken = jwt.sign(payload, process.env.AUTH_SECRET!, {expiresIn: accessTokenExpiry})
    const refreshToken = uuid()
    return {
        accessToken,
        refreshToken
    }
}

const getOptions = (tokenType: TokenType)=>{
    return {
            httpOnly: true,
            maxAge: tokenType === "at" ? tenMinuteInMs : sevenDaysInMs,
            secure: process.env.NODE_ENV === "dev" ? false : true,
            samesite: 'none',
            domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.CLIENT!.split("//").pop()
        }
}


export const signup = async(req:Request,res:Response) => { 
    try{
        const {email,mobile,role} = req.body

        const Email = await UserModel.findOne({email})

        if(Email)
            res.json({message: "Email Already exits"})

        const Mobile = await UserModel.findOne({mobile})

        if(Mobile)
            res.json({message: "Number Already exits"})
            
        if (role === 'admin') 
          return res.status(403).json({ message: "You cannot signup as an Admin directly." });
  

         await UserModel.create(req.body)
         res.json({message: 'Signup Success'})
    }
    catch(err)
    {
        console.log(err)
    }
 }

 export const Login = async(req:Request,res:Response) => { 
    try{
        const {email,password} = req.body
        const user = await UserModel.findOne({email})

        if(!user)
            return res.status(404).json({ message: "User not found,Please signup first" });

        const isLogin = await bcrypt.compare(password, user.password as string)

        if(!isLogin)
            return res.status(403).json({ message: "Password is Invalid !" });

        const payload = {
             id: user._id,
             fullname: user.fullname,
             email: user.email,
             mobile: user.mobile,
             role: user.role
        }

        const {accessToken,refreshToken} = generateToken(payload)

       await UserModel.updateOne({_id: user._id}, {$set: {
            refreshToken,
            expiry: moment().add(7, 'days').toDate()
        }})

        res.cookie("accessToken",accessToken,getOptions('at'))
        res.cookie("refreshToken",refreshToken,getOptions("rt"))

         res.json({message: 'Login Success'})
    }
    catch(err)
    {
        console.log(err)
    }
 }

 export const createthis = (req:Request,res:Response) => { 
    try{
        res.json({message: 'i am teacher get'})
    }
    catch(err)
    {
        console.log(err)
    }
  }

  export const getSession = async (req: Request, res: Response)=>{
      try {
          const accessToken = req.cookies.accessToken
  
          if(!accessToken)
               return res.status(401).json({ message: "Invalid Token!" });
  
          const session = await jwt.verify(accessToken, process.env.AUTH_SECRET!) as JwtPayload & {id: string}
          console.log(session)

          const user = await UserModel.findById(session.id)
      .select("-password -refreshToken -expiry");

    if (!user)
      return res.status(404).json({
        message: "User not found",
      });

    
          res.json(user)
      }
      catch(err)
      {
          console.log(err)
      }
  }

  export const updateStudent = async (req: Request, res: Response) => {
    try {
      const sessionReq = req as SessionInterface
      const StudentId = sessionReq.session.id
      const {fullname,email,mobile} = req.body
  
      const updateProfile = await UserModel.findOneAndUpdate(
        {_id: StudentId},
        {
          $set: {
            fullname,
            email,
            mobile
          }
        },{new: true, runValidators: true}
      )
  
      if(!updateProfile)
         return res.status(404).json({message: "Student not found"})
  
      return res.json({ 
           message: 'Student Profile updated Successfully!',
           profile: updateProfile
       });
      }
      catch (err) {
      console.log(err);
    }
  }