// Run this file using mongosh: mongosh "mongodb://127.0.0.1:27017" students.mongodb.js
// Or copy/paste each section into mongosh / MongoDB Compass.
// Run the setup section only once on a fresh collegeDB database.

use collegeDB;

// SETUP: Run once. If you need a clean rerun, first run: db.students.drop()
db.students.insertMany([
  { id: 1, name: "Aarav Mehta", department: "CSE", city: "Delhi", marks: 78, attendance: 85 },
  { id: 2, name: "Neha Singh", department: "IT", city: "Noida", marks: 91, attendance: 92 },
  { id: 3, name: "Rohan Gupta", department: "CSE", city: "Gurugram", marks: 54, attendance: 60 },
  { id: 4, name: "Simran Kaur", department: "ECE", city: "Delhi", marks: 67, attendance: 74 },
  { id: 5, name: "Vikram Rao", department: "IT", city: "Delhi", marks: 45, attendance: 55 },
  { id: 6, name: "Isha Jain", department: "ECE", city: "Noida", marks: 88, attendance: 90 }
]);

// Q5. New admission: insert Kabir, then display all IT students.
db.students.insertOne({
  id: 7,
  name: "Kabir Anand",
  department: "IT",
  city: "Delhi",
  marks: 72,
  attendance: 80
});

db.students.find({ department: "IT" });

// Q6. Marks search: inclusive range 60 to 90; display only name and marks.
db.students.find(
  { marks: { $gte: 60, $lte: 90 } },
  { _id: 0, name: 1, marks: 1 }
);

// Q7. CSE and ECE students with attendance >= 70, sorted by marks descending.
db.students.find({
  department: { $in: ["CSE", "ECE"] },
  attendance: { $gte: 70 }
}).sort({ marks: -1 });

// Q8. Add 5 marks to every IT student.
db.students.updateMany(
  { department: "IT" },
  { $inc: { marks: 5 } }
);

// Add "topper" to student id 2 without duplicating it.
db.students.updateOne(
  { id: 2 },
  { $addToSet: { skills: "topper" } }
);

// Display updated IT students and student id 2 for verification.
db.students.find({ department: "IT" });
db.students.findOne({ id: 2 });

// Q9. One ordered bulkWrite call. Operations execute in the listed order.
db.students.bulkWrite(
  [
    {
      insertOne: {
        document: {
          id: 8,
          name: "Ananya Verma",
          department: "CSE",
          city: "Ghaziabad",
          marks: 82,
          attendance: 88
        }
      }
    },
    {
      updateOne: {
        filter: { id: 3 },
        update: { $inc: { marks: 10 } }
      }
    },
    {
      updateOne: {
        filter: { id: 15 },
        update: { $set: { marks: 60 } },
        upsert: true
      }
    },
    {
      deleteMany: {
        filter: { attendance: { $lt: 60 } }
      }
    }
  ],
  { ordered: true }
);

// Final collection after Q9.
db.students.find().sort({ id: 1 });
