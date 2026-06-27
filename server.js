require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const Student = mongoose.model(
    "Student",
    new mongoose.Schema({
        name: String,
        email: String,
        department: String,
        cgpa: Number
    })
);

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// ===========================
// POST - Add Student
// ===========================
app.post("/students", async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: "Student Added Successfully!",
            student
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

// ===========================
// GET - Load Students
// ===========================
app.get("/students", async (req, res) => {

    try {

        const students = await Student.find();

        res.json({
            students
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});