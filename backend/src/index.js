import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import {router} from "./routes/userRoutes.js";
import connectDB from "./utils/db.js";

import {propertyRouter} from "./routes/propertyRouter.js";


dotenv.config(); 

const app=express();

// express.json
app.use(express.json({limit:"100mb"}))

// urlencoded
app.use(express.urlencoded({limit:"100mb", extended:true}))

// cookieParser
app.use(cookieParser())

const port =process.env.PORT; 

// one test route
app.get("/", (req,res)=>{
    res.send("HomelyHub server is running ")
})

app.use("/api/v1/rent/user",router)
app.use("/api/v1/rent/listing",propertyRouter)

connectDB();

app.listen(port,()=>{
    console.log(`App is running on port no: ${port}`);
})