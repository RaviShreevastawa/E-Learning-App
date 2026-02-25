import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import dotenv from 'dotenv';

const app = express()

dotenv.config({ path: './.env' });

app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())


// import routes 
import userRouter from './Routes/userRoutes.js'
import contactRouter from './Routes/contactRoutes.js'


//Route Declairation
app.use("/api/v1/users", userRouter)
app.use('/api/v1/contacts', contactRouter); // new route for contacts

export {app}