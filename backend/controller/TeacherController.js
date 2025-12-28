// controllers/teacherController.js

const teacherModel = require("../models/teachersModel")

// Create teacher
const createTeacher = async (req, res) => {
    try {
        const { name, subjects, address, phone, periods, section } = req.body;

        // check if teacher with same name already exists
        const existTeacher = await teacherModel.findOne({ name });
        if (existTeacher) {
            return res.status(401).json({ message: "This teacher already exists" });
        }

        const newTeacher = new teacherModel({
            name,
            subjects,
            address,
            phone,
            periods,
            section
        });

        const saveTeacher = await newTeacher.save();
        res.status(201).json(saveTeacher);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

// Read all teachers
const readTeachers = async (req, res) => {
    try {
        const teachers = await teacherModel.find();
        res.json(teachers);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

// Read single teacher
const readSingleTeacher = async (req, res) => {
    try {
        const teacher = await teacherModel.findById(req.params.id);
        if (!teacher) return res.status(404).json({ message: "teacher not found" });
        res.json(teacher);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

// Update teacher
const updateTeacher = async (req, res) => {
    try {
        const updateT = await teacherModel.updateOne(
            { _id: req.params.id },
            { $set: req.body }
        );
        res.json({ message: "success update", result: updateT });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

// Delete teacher
const deleteTeacher = async (req, res) => {
    try {
        await teacherModel.deleteOne({ _id: req.params.id });
        res.json({ message: "success delete" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

module.exports = {
    createTeacher,
    readTeachers,
    readSingleTeacher,
    updateTeacher,
    deleteTeacher
};
