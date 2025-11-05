// Import mongoose
const mongoose = require("mongoose")

// Connect to MongoDB (change the URL if needed)
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB successfully!"))
  .catch((err) => console.log("❌ Connection error:", err))

// Define a schema (structure of documents)
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
})

// Create a model (represents a collection)
const Student = mongoose.model("Student", studentSchema)

// ==========================
// 🔹 CREATE
async function createStudent() {
  const student = new Student({
    name: "Sanoobar",
    age: 21,
    course: "Computer Science",
  })
  const result = await student.save()
  console.log("✅ Student Created:", result)
}

// 🔹 READ
async function getStudents() {
  const students = await Student.find()
  console.log("📘 All Students:", students)
}

// 🔹 UPDATE
async function updateStudent(id) {
  const result = await Student.updateOne(
    { _id: id },
    { $set: { course: "Data Science" } }
  )
  console.log("📝 Update Result:", result)
}

// 🔹 DELETE
async function deleteStudent(id) {
  const result = await Student.deleteOne({ _id: id })
  console.log("🗑️ Delete Result:", result)
}

// ==========================
// Run all CRUD operations step by step
async function runCRUD() {
  await createStudent()
  await getStudents()

  // Replace this ID with one from your MongoDB after create
  // Example: await updateStudent("6524b7f8c8b4eabc12345678");
  // Example: await deleteStudent("6524b7f8c8b4eabc12345678");
}

runCRUD()
