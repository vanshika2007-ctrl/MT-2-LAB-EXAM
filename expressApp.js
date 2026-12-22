import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

// Part A uses an in-memory array. Data resets whenever the server restarts.
let students = [
  {
    id: 1,
    name: "Aarav Mehta",
    department: "CSE",
    city: "Delhi",
    marks: 78,
    attendance: 85,
  },
  {
    id: 2,
    name: "Neha Singh",
    department: "IT",
    city: "Noida",
    marks: 91,
    attendance: 92,
  },
  {
    id: 3,
    name: "Rohan Gupta",
    department: "CSE",
    city: "Gurugram",
    marks: 54,
    attendance: 60,
  },
];

// Required fields for creating a student.
const requiredFields = [
  "id",
  "name",
  "department",
  "city",
  "marks",
  "attendance",
];

function validateStudent(student, requireAllFields = true) {
  if (!student || typeof student !== "object" || Array.isArray(student)) {
    return "Request body must be a JSON object";
  }

  const fieldsToCheck = requireAllFields
    ? requiredFields
    : Object.keys(student).filter((field) => field !== "id");

  if (!requireAllFields && fieldsToCheck.length === 0) {
    return "Provide at least one field to update";
  }

  for (const field of fieldsToCheck) {
    if (student[field] === undefined || student[field] === null || student[field] === "") {
      return `Missing required field: ${field}`;
    }
  }

  if (student.id !== undefined && (!Number.isInteger(Number(student.id)) || Number(student.id) <= 0)) {
    return "id must be a positive integer";
  }

  if (student.name !== undefined && typeof student.name !== "string") {
    return "name must be a string";
  }
  if (student.department !== undefined && typeof student.department !== "string") {
    return "department must be a string";
  }
  if (student.city !== undefined && typeof student.city !== "string") {
    return "city must be a string";
  }

  if (student.marks !== undefined &&
      (typeof student.marks !== "number" || !Number.isFinite(student.marks) ||
       student.marks < 0 || student.marks > 100)) {
    return "marks must be a number between 0 and 100";
  }

  if (student.attendance !== undefined &&
      (typeof student.attendance !== "number" || !Number.isFinite(student.attendance) ||
       student.attendance < 0 || student.attendance > 100)) {
    return "attendance must be a number between 0 and 100";
  }

  return null;
}

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).type("html").send(`
    <!DOCTYPE html>
    <html lang="en">
      <head><meta charset="UTF-8"><title>Department Student Records</title></head>
      <body>
        <h1>Welcome to the Department Student Record Management System</h1>
        <p>Use this application to manage student records.</p>
      </body>
    </html>
  `);
});

app.get("/about", (req, res) => {
  res.status(200).type("html").send(`
    <!DOCTYPE html>
    <html lang="en">
      <head><meta charset="UTF-8"><title>About the College</title></head>
      <body>
        <h1>ABES Engineering College</h1>
        <p>Department Office Timings: Monday to Friday, 9:00 AM to 5:00 PM.</p>
      </body>
    </html>
  `);
});

// Q2. JSON responses. Keep /students/count before /students/:id.
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});

app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  return res.status(200).json(student);
});

// Q3. Add a student.
app.post("/students", (req, res) => {
  const validationError = validateStudent(req.body, true);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const newStudent = { ...req.body, id: Number(req.body.id) };

  if (students.some((student) => student.id === newStudent.id)) {
    return res.status(409).json({ message: "A student with this id already exists" });
  }

  students.push(newStudent);
  return res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

// Update supplied fields only; the URL id is always retained.
app.put("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const studentIndex = students.findIndex((student) => student.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const validationError = validateStudent(req.body, false);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const updatedFields = { ...req.body };
  delete updatedFields.id;

  students[studentIndex] = {
    ...students[studentIndex],
    ...updatedFields,
    id: studentId,
  };

  return res.status(200).json({
    message: "Student updated successfully",
    student: students[studentIndex],
  });
});

app.delete("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const studentIndex = students.findIndex((student) => student.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];
  return res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent,
  });
});

// Q4. Unknown routes.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler must be after routes and the 404 middleware.
// express.json() malformed JSON errors arrive here before route handling.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
