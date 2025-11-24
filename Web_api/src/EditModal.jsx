import { useState } from "react";

function EditModal({ user, onClose, onSave }) {
  const [form, setForm] = useState(user);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Edit User</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <button>Save</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
