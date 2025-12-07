import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import Student from "./Student.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Cho phép frontend truy cập API
app.use(express.json()); // Parse JSON request
app.use(bodyParser.urlencoded({ extended: true }));

// Kết nối MongoDB (thay URL theo DB của bạn)
mongoose
  .connect("mongodb://localhost:27017/student_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// Route test
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Bài 3 : Thêm Chức năng Chỉnh Sửa Thông Tin Học sinh
app.get("/api/students/:id", async (req, res) => {
  try {
    const stu = await Student.findById(req.params.id);
    if (!stu) return res.status(404).json({ error: "Student not found" });
    res.json(stu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
// Bai 2: Tạo mới học sinh
app.post("/api/students", async (req, res) => {
  try {
    const newStudent = await Student.create(req.body); // tạo document mới từ dữ liệu gửi lên
    res.status(201).json(newStudent);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
// Bài 3 : Thêm Chức năng Chỉnh Sửa Thông Tin Học sinh
app.put("/api/students/:id", async (req, res) => {
  try {
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedStu) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
// Bài 4: Thêm Chức năng Xóa Học sinh
// DELETE /api/students/:id
app.delete("/api/students/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Đã xóa học sinh", id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
