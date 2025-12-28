const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
require("dotenv").config()
const app=express()

// Routers

const studentRouter=require("./router/studentsRouter")
const feeRouter=require("./router/feeRouter")
const TeacherRouter=require("./router/TeacherRouter")
const AttendanceRouter=require("./router/AttendanceRouter")
const AdminRouter = require ("./router/adminRouter")
const expenseRouter = require ("./router/expenseRouter")

// env validation 
const Port=process.env.Port || 5100
const MONGODB_URL = process.env.Mongdb_Url;
app.use(cors())
app.use(express.json())

// uses
app.use(studentRouter)
app.use(feeRouter)
app.use(TeacherRouter)
app.use(AttendanceRouter)
app.use(AdminRouter)
app.use(expenseRouter)

// mongo connection
mongoose.connect(MONGODB_URL)
  .then(() => console.log("✅ succes connection"))
  .catch((err) => console.error("❌ mongo connection error:", err));


//   portal number
app.listen(Port,()=>console.log("server is running.."))