
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/studentDB')
.then(() => console.log('MongoDB Connected'));

const Student = mongoose.model('Student', {
    name: String,
    age: Number,
    course: String
});

// Get Students
app.get('/students', async (req, res) => {
    res.json(await Student.find());
});

// Add Student
app.post('/students', async (req, res) => {
    res.json(await Student.create(req.body));
});

// Delete Student
app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send('Student Deleted');
});

app.listen(5001, () => {
    console.log('Server running on port 5001');
});
