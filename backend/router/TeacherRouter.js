const express = require("express");
const router = express.Router();
const teacherController = require("../controller/TeacherController");

router.post("/create/teacher", teacherController.createTeacher);
router.get("/read/teachers", teacherController.readTeachers);
router.get("/read/teacher/:id", teacherController.readSingleTeacher);
router.put("/update/teacher/:id", teacherController.updateTeacher);
router.delete("/delete/teacher/:id", teacherController.deleteTeacher);

module.exports = router;
