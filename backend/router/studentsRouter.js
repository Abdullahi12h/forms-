const studentController=require("../controller/studentsController")
const express=require("express")
const router=express.Router()

router.post("/create/student", studentController.createStudent)
router.get("/read/student", studentController.readStudents)
router.delete("/delete/student/:id", studentController.deleteStudent)
router.get("/readSingle/student/:id", studentController.readSingleStudent)
router.put("/update/student/:id", studentController.updateStudents)



module.exports=router