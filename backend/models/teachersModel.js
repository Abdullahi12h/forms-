const mongoose=require("mongoose")

const teachersSchema=mongoose.Schema({
    name:{type:String, required:true},
    subjects:{type:String, required:true},
    address:{type:String, required:true},
    phone:{type:Number, required:true},
    periods:{type:Number, required:true},
    section:{type:Number, required:true},
})

module.exports=mongoose.model("teachers", teachersSchema)