const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {

  const student = {
    id: Date.now(),
    name: req.body.name,
    course: req.body.course
  };

  students.push(student);

  res.status(201).json(student);
});

app.delete("/students/:id", (req, res) => {

  students = students.filter(
    student => student.id != req.params.id
  );

  res.json({
    message: "Deleted"
  });
});
app.put("/students/:id", (req, res) => {

  const student = students.find(
    s => s.id == req.params.id
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  student.name = req.body.name;
  student.course = req.body.course;

  res.json(student);
});

app.listen(3000, () => {
  console.log("Server Running");
});
