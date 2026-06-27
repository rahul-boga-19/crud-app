import { useNavigate } from "react-router-dom";

function TaskCard({ task, onDelete }) {
  const navigate = useNavigate();

  return (
    <div style={cardStyle(task.completed)}>
      <div>
        <h3 style={{ marginBottom: "4px", textDecoration: task.completed ? "line-through" : "none" }}>
          {task.title}
        </h3>
        {task.description && (
          <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "8px" }}>
            {task.description}
          </p>
        )}
        <span style={badgeStyle(task.completed)}>
          {task.completed ? "✅ Completed" : "🕐 Pending"}
        </span>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => navigate(`/edit/${task.id}`)} style={btn("#2563EB")}>Edit</button>
        <button onClick={() => onDelete(task.id)}            style={btn("#DC2626")}>Delete</button>
      </div>
    </div>
  );
}

const cardStyle = (done) => ({
  display: "flex", justifyContent: "space-between", alignItems: "flex-start",
  padding: "16px", marginBottom: "12px", borderRadius: "8px",
  border: "1px solid #e5e7eb", background: done ? "#f0fdf4" : "#ffffff",
  boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
});
const badgeStyle = (done) => ({
  fontSize: "12px", padding: "2px 10px", borderRadius: "999px",
  background: done ? "#dcfce7" : "#fef3c7",
  color:      done ? "#166534" : "#92400e",
});
const btn = (bg) => ({
  padding: "6px 14px", background: bg, color: "#fff",
  border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px",
});

export default TaskCard;