import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EditTask from "./pages/EditTask";

function App() {
  return (
    <Router>
      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "32px", fontSize: "28px" }}>
         CRUD APP
        </h1>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/edit/:id" element={<EditTask />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;