

const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());

let students = [
    { id: 1, name: 'Rahul', course: 'DevOps' },
    { id: 2, name: 'Priya', course: 'AWS' },
    { id: 3, name: 'Amit', course: 'Java' }
];

app.get('/', (req, res) => {
    res.send('Welcome to Student Management System!');
});

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: 'Student added successfully!',
        student: newStudent
    });
});

app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    student.name = req.body.name || student.name;
    student.course = req.body.course || student.course;

    res.json({
        message: 'Student updated successfully!',
        student: student
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
