import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";



// Bài 3 : Thêm Chức năng Chỉnh Sửa Thông Tin Học sinh
function EditStudent() {
  const { id } = useParams();        // lấy id trên URL
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  // Lấy dữ liệu cũ để hiển thị lên form
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/api/students/${id}`, {
        name,
        age: Number(age),
        class: stuClass,
      })
      .then((res) => {
        alert("Cập nhật thành công!");
        navigate("/"); // quay về trang danh sách
      })
      .catch((err) => console.error("Lỗi khi cập nhật:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Chỉnh sửa học sinh</h1>

      <form onSubmit={handleUpdate}>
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

        <button type="submit">Lưu thay đổi</button>
      </form>
    </div>
  );
}

export default EditStudent;
