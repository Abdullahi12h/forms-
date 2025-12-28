const studentModel=require("../models/studentModel")

const createStudent=async(req,res)=>{
    try {
        const {name,sections,parentName,phoneparent}=req.body
        const existName=await studentModel.findOne({name})
        if(existName){
            res.status(401).json({message:"this name is already exist"})
        }
       const newStudent=  studentModel({
        name,
        sections,
        parentName,
        phoneparent
       })

       const saveStudent=await newStudent.save()
       res.send(saveStudent)


    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error"})
    }
}

// read data

const readStudents=async(req,res)=>{
    try {
        const readDta=await studentModel.find()

        res.send(readDta)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"server error"})
    }
}

// delete data

const deleteStudent= async(req,res)=>{
    try {
        const deleted=await studentModel.deleteOne({_id:req.params.id})
        res.send("success delete")
    } catch (error) {
      console.log(error)
        res.status(500).json({message:"server error"})   
    }
}

// read single student

const readSingleStudent=async(req,res)=>{
       try {
        const readSingle=await studentModel.find({_id:req.params.id})
        res.send(readSingle)
    } catch (error) {
      console.log(error)
        res.status(500).json({message:"server error"})   
    }
}

// update students

const updateStudents= async(req,res)=>{
    try {
        const updateSt=await studentModel.updateOne(
            {_id:req.params.id},
            {$set:req.body}
        )
        res.send("succes update")
    } catch (error) {
           console.log(error)
        res.status(500).json({message:"server error"}) 
    }
}

module.exports={createStudent,readStudents,deleteStudent,readSingleStudent,updateStudents}