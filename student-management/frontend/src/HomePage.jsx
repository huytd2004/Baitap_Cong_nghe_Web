// HomePage.js
import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function HomePage() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:5000/api/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  };
// Bài 2: Thêm học sinh
  const handleAddStudent = (e) => {
    e.preventDefault();

    const newStudent = { name, age, class: stuClass };

    axios
      .post("http://localhost:5000/api/students", newStudent)
      .then((res) => {
        alert("Thêm học sinh thành công!");
        setName("");
        setAge("");
        setStuClass("");

        // thêm vào state (dùng dữ liệu server trả về)
        setStudents((prev) => [...prev, res.data]);
      })
      .catch((err) => console.error(err));
  };
  // Bài 4: Thêm Chức năng Xóa Học sinh 
  const handleDelete = (id) => {
    // Optional: confirm để tránh xóa nhầm
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;

    axios
      .delete(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        console.log(res.data.message);
        // Cách nhanh: update state cục bộ (không cần gọi lại API)
        setStudents((prevList) => prevList.filter((s) => s._id !== id));
      })
      .catch((err) => {
        console.error("Lỗi khi xóa:", err);
        alert("Xảy ra lỗi khi xóa. Kiểm tra console.");
      });
  };

  // Bài 5: Tìm Kiếm Học sinh theo Tên
  // Lọc danh sách học sinh theo tên
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Bài 6: Sắp Xếp Danh Sách Học sinh theo Tên 
  // Sắp xếp danh sách đã lọc theo tên
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý học sinh</h1>
      {/* Bài 5: Tìm Kiếm Học sinh theo Tên */}
      {/* Ô tìm kiếm và sắp xếp */}
      <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "15px" }}>
        <input
          type="text"
          placeholder="Tìm kiếm theo tên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            padding: "8px 12px", 
            width: "300px", 
            fontSize: "14px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />
        {searchTerm && (
          <span style={{ color: "#666" }}>
            Tìm thấy {filteredStudents.length} kết quả
          </span>
        )}
        {/* Bài 6: Sắp Xếp Danh Sách Học sinh theo Tên  */}
        <button 
          onClick={() => setSortAsc(prev => !prev)}
          style={{
            padding: "8px 16px",
            fontSize: "14px",
            cursor: "pointer",
            border: "1px solid #007bff",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "4px"
          }}
        >
          Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
      </div>

      {/*  Bài 2 : Form thêm học sinh*/}
      <form onSubmit={handleAddStudent} style={{ marginBottom: "20px" }}>
        <h2>Thêm học sinh</h2>

        <input
          type="text"
          placeholder="Họ tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Tuổi"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="text"
          placeholder="Lớp"
          value={stuClass}
          onChange={(e) => setStuClass(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Thêm học sinh</button>
      </form>

      {/* Danh sách */}
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {sortedStudents.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.class}</td>
              <td>
                <Link to={`/edit/${s._id}`}>
                  <button style={{ marginRight: 6 }}>Sửa</button>
                </Link>
                {/* Bài 4: Thêm Chức năng Xóa Học sinh  */}
                <button onClick={() => handleDelete(s._id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Hiển thị thông báo khi không tìm thấy kết quả */}
      {sortedStudents.length === 0 && (
        <p style={{ marginTop: "20px", color: "#999", fontStyle: "italic" }}>
          {searchTerm 
            ? `Không tìm thấy học sinh nào với từ khóa "${searchTerm}"` 
            : "Chưa có học sinh nào trong danh sách"
          }
        </p>
      )}
    </div>
  );
}

export default HomePage;
