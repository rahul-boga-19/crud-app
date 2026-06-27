import { useState } from "react";
import { createTask } from "../api/taskApi";

function TaskForm({ onTaskCreated }) {
  const [form,    setForm]    = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Title is required.");
    try {
      setLoading(true);
      setError("");
      await createTask(form);
      setForm({ title: "", description: "" });
      onTaskCreated();
    } catch {
      setError("Failed to create task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Add New Task</h2>
      {error && <p style={{ color: "red", marginBottom: "8px" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Task title *"
          style={inputStyle}
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description (optional)"
          rows={3}
          style={inputStyle}
        />
        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>
    </div>
  );
}

const formStyle = { display: "flex", flexDirection: "column", gap: "10px", maxWidth: "500px" };
const inputStyle = { padding: "10px", fontSize: "14px", borderRadius: "6px", border: "1px solid #d1d5db", width: "100%" };
const btnStyle  = { padding: "10px 20px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px", alignSelf: "flex-start" };

export default TaskForm;