const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const router = express.Router();

const filePath = path.join(__dirname, "students.json");

// Read students from JSON file
async function getStudents() {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

// GET all students
router.get("/", async (req, res) => {
    const students = await getStudents();

    const branch = req.query.branch;

    if (branch) {
        const filteredStudents = students.filter(
            student => student.branch === branch
        );

        return res.json(filteredStudents);
    }

    res.json(students);
});

// GET student by ID
router.get("/:id", async (req, res) => {
    const students = await getStudents();

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (student) {
        res.json(student);
    } else {
        res.status(404).json({
            message: "Student not found"
        });
    }
});

// POST new student
router.post("/", async (req, res) => {
    const { name, branch } = req.body;

    if (!name || !branch) {
        return res.status(400).json({
            message: "name and branch are required"
        });
    }

    const students = await getStudents();

    const newStudent = {
        id: students.length + 1,
        name: name,
        branch: branch
    };

    students.push(newStudent);

    // Save data into students.json
    await fs.writeFile(
        filePath,
        JSON.stringify(students, null, 2)
    );

    res.status(201).json(newStudent);
});

module.exports = router;
