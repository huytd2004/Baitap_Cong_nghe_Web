import { useEffect, useState } from "react";
import UsersTable from "./UsersTable";
import EditModal from "./EditModal";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const [editingUser, setEditingUser] = useState(null);

  // ======================
  // Fetch users
  // ======================
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        alert(err.message);
      }
    };
    load();
  }, []);

  // ======================
  // Search filter
  // ======================
  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const pageUsers = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // ======================
  // Create user
  // ======================
  const handleAdd = async (e) => {
    e.preventDefault();

    const newUser = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const created = await res.json();

      // Update UI manually
      setUsers([...users, { ...created, id: users.length + 1 }]);

      e.target.reset();
    } catch (err) {
      alert("CREATE ERROR: " + err.message);
    }
  };

  // ======================
  // Update user
  // ======================
  const handleUpdate = async (updatedUser) => {
    try {
      await fetch(`${API_URL}/${updatedUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
      setEditingUser(null);
    } catch (err) {
      alert("UPDATE ERROR: " + err.message);
    }
  };

  // ======================
  // Delete user
  // ======================
  const handleDelete = async (id) => {
    if (!confirm("Delete this user?")) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });

      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      alert("DELETE ERROR: " + err.message);
    }
  };

  return (
    <div className="container">
      <h1>CRUD Users (React + Vite)</h1>

      {/* Search */}
      <input
        placeholder="Search by name..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Create Form */}
      <h3>Add User</h3>
      <form onSubmit={handleAdd}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" placeholder="Phone" required />
        <button>Add</button>
      </form>

      {/* User table */}
      <UsersTable
        users={pageUsers}
        onEdit={setEditingUser}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              background: currentPage === i + 1 ? "#ddd" : "",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <EditModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
}

export default App;
