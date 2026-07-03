import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB!)

.then(()=>console.log('Database connected'))
.catch(()=>console.log('Database Disconnected'))

import express, { Request, Response } from 'express'
import UserRouter from './router/user.routes.js'
import cookiesParser from 'cookie-parser'
import TutorRouter from './router/tutor.routes.js'
import BookingRouter from './router/booking.routes.js'
import cors from 'cors'
import corsConfig from './utils/cors.js'

const app = express()
app.listen(process.env.PORT,()=>console.log(`PORT is running on ${process.env.PORT} `))

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(cookiesParser())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/auth",UserRouter)
app.use("/teacher",TutorRouter)
app.use("/booking",BookingRouter)