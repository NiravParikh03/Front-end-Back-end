import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = import.meta.env.VITE_APP_URL?.replace(/\/$/, "");
  const API_BASE = `${API_URL}/api/users`;

  const apiClient = useMemo(
    () =>
      axios.create({
        baseURL: API_BASE,
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      }),
    [API_BASE]
  );

  const getUsers = useCallback(async () => {
    try {
      const res = await apiClient.get("");
      if (Array.isArray(res.data)) setUsers(res.data);
      else setUsers([]);
    } catch (err) {
      console.error("❌ API call failed:", err);
    }
  }, [apiClient]);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiClient.put(`/${editingId}`, form);
        setEditingId(null);
      } else {
        await apiClient.post("", form);
      }
      setForm({ name: "", email: "", age: "" });
      getUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/${id}`);
      getUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, age: user.age });
    setEditingId(user._id);
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <form onSubmit={handleSubmit} className="crud-form">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
