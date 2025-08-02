import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config.js'
import cartrRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
const app=express()
const port=4000
//middleware
app.use(express.json())
app.use(cors())
//mongodb://localhost:27017
//mongodb+srv://subhranshuswayamprava03:Mongodb2004@cluster0.vnnhkyd.mongodb.net/?
app.get('/',(req,res)=>{
    res.send("Api Working")
})
// db
connectDB();
//api endpoint
app.use('/api/food',foodRouter)
app.use('/images',express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartrRouter)
app.use('/api/order',orderRouter)
app.listen(port,()=>{
    console.log(`Server Started At ${port} Port`);
})