const mongoose=require("mongoose")

const FeeSchema=mongoose.Schema({
   name: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "students",
    required: true,
  },
    section: {
    type: String, // Change from ObjectId to String
    required: true,
  },
  amount: { type: Number, required: true },
  month: { type: String, required: true }, 
  paidDate: { type: Date, default: Date.now },
})

module.exports=mongoose.model("fee", FeeSchema)