import { useEffect, useState } from "react";
import { fetchTasks, deleteTask } from "../api/taskApi";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Home() {
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await fetchTasks();
      setTasks(res.data);
    } catch {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert("Failed to delete.");
    }
  };

  return (
    <div>
      <TaskForm onTaskCreated={loadTasks} />
      <hr style={{ margin: "28px 0", borderColor: "#e5e7eb" }} />

      {loading && <p>Loading tasks...</p>}
      {error   && <p style={{ color: "red" }}>{error}</p>}
      {!loading && tasks.length === 0 && <p>No tasks yet. Add one above!</p>}

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onDelete={handleDelete} />
      ))}
    </div>
  );
}

export default Home;