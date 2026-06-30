const express = require('express')
const app = express();
const path = require("path");

app.use(express.static(__dirname));

app.use(express.json());

let users = [
  {
    id: 1,
    name: 'Yash gusain',
    course: 'Btech'
  }
];
app.get('/', (req, res) => {
  res.send('Student management system')
});

app.get('/students', (req, res) => {
  res.json(users)
});
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id)
  const student = users.find(u => u.id === id)
  if (!student) {
    return res.status(404).json({ error: 'Student not found' })
  }
  res.json(student)
});
app.post('/students', (req, res) => {
  const { name, course } = req.body
  const newStudent = {
    id: users.length + 1,
    name,
    course
  };

  users.push(newStudent);

  res.status(201).json({
    message: "Student Added",
    student: newStudent
  });

});
app.put("/students/:id", (req, res) => {

  const id = Number(req.params.id);

  const student = users.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  student.name = req.body.name || student.name;
  student.course = req.body.course || student.course;

  res.json({
    message: "Student Updated",
    student
  });

});

// Delete Student
app.delete("/students/:id", (req, res) => {

  const id = Number(req.params.id);

  users = users.filter(s => s.id !== id);

  res.json({
    message: "Student Deleted"
  });

});



app.listen(3000, () => {
  console.log('Server is running on port 3000')
})