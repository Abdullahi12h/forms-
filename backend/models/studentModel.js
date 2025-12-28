const mongoose=require("mongoose")

const studentSchema=mongoose.Schema({
    name:{type:String, required:true},
    sections:{type:String, required:true},
    parentName:{type:String, required:true},
    phoneparent:{type:Number, required:true},
})

module.exports=mongoose.model("students", studentSchema)