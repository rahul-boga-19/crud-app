import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchTaskById, updateTask } from "../api/taskApi";

function EditTask() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", completed: false });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTaskById(id)
      .then((res) => {
        const { title, description, completed } = res.data;
        setForm({ title, description, completed });
      })
      .catch(() => setError("Failed to load task."));
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateTask(id, form);
      navigate("/");
    } catch {
      setError("Failed to update task.");
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Edit Task</h2>
      {error && <p style={{ color: "red", marginBottom: "12px" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title *"
          required
          style={inputStyle}
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={4}
          style={inputStyle}
        />
        <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input
            type="checkbox"
            name="completed"
            checked={form.completed}
            onChange={handleChange}
          />
          Mark as Completed
        </label>
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit"                        style={btn("#2563EB")}>Update</button>
          <button type="button" onClick={() => navigate("/")} style={btn("#6b7280")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

const formStyle = { display: "flex", flexDirection: "column", gap: "12px", maxWidth: "500px" };
const inputStyle = { padding: "10px", fontSize: "14px", borderRadius: "6px", border: "1px solid #d1d5db", width: "100%" };
const btn = (bg) => ({ padding: "10px 20px", background: bg, color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" });

export default EditTask;