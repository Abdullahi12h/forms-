const feeModel=require("../models/feeModel")
const studentModel=require("../models/studentModel")

const mongoose = require("mongoose");

const createFee = async (req, res) => {
  try {
    const { nameId, amount, month, sectionId } = req.body;

    if (!nameId || !amount || !month || !sectionId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!mongoose.Types.ObjectId.isValid(nameId)) {
      return res.status(400).json({ message: "Invalid Student ID" });
    }

    // Verify student exists
    const student = await studentModel.findById(nameId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const newFee = new feeModel({
      name: nameId,
      amount: Number(amount),
      month: month,
      section: sectionId, // Now accepts string like "sectionA"
    });

    await newFee.save();
    
    // Populate the response (only name since section is now string)
    const populatedFee = await feeModel.findById(newFee._id)
      .populate('name', 'name');
      
    res.json(populatedFee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};



const readFee=async(req,res)=>{
    try {
        const getFee=await feeModel.find()
        .populate('name', 'name')
        .populate('section', 'sections')

        res.send(getFee)
    } catch (error) {
        console.log(error)
        res.status(401).json({message: "server error"})
    }
}

// delete fee

const deleteFee=async(req,res)=>{
    try {
    const deleted=await feeModel.deleteOne({_id:req.params.id})
    res.send("success delete")
    } catch (error) {
        console.log(error)
        res.status(401).json({message: "server error"}) 
    }
   
}

// readsigle Fee

const readSingle=async(req,res)=>{
    try {
        const get=await feeModel.find({_id:req.params.id})
        res.send(get)
    } catch (error) {
        console.log(error)
        res.status(401).json({message: "server error"})
    }
}

// update fee

const updateFee= async(req,res)=>{
    try {
        const updated=await feeModel.updateOne(
            {_id:req.params.id},
            {$set:req.body}
        )
        res.send("success update")
    } catch (error) {
         console.log(error)
        res.status(401).json({message: "server error"})
    }
}
module.exports={createFee,readFee,deleteFee,readSingle,updateFee}