const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Student = require("../models/studentModel");

// ✅ Attendance report by class & date
router.get("/api/attendance/report", async (req, res) => {
  try {
    const { class: cls, date } = req.query;

    // Hubi in class iyo date la soo diray
    if (!cls || !date) {
      return res.status(400).json({ message: "Class and date are required" });
    }

    // Raadi attendance taariikhdaas
    const records = await Attendance.find({ date }).populate("studentId");

    // Haddii wax attendance ah aan la helin → soo celin dhammaan ardayda oo status = "Not Marked"
    if (!records || records.length === 0) {
      const students = await Student.find({ sections: cls });
      const empty = students.map((stu) => ({
        studentId: stu._id,
        name: stu.name,
        sections: stu.sections,
        status: "Not Marked", // default marka aanan weli la xareyn
      }));
      return res.json(empty);
    }

    // Haddii attendance la helay → ku dar status
    const students = await Student.find({ sections: cls });
    const merged = students.map((stu) => {
      const found = records.find(
        (r) => r.studentId._id.toString() === stu._id.toString()
      );
      return {
        studentId: stu._id,
        name: stu.name,
        sections: stu.sections,
        status: found ? found.status : "Absent", // default Absent haddii taariikhda la sameeyay laakiin lagama helin
      };
    });

    res.json(merged);
  } catch (err) {
    console.error("❌ Error fetching attendance report:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
