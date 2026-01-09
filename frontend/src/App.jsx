import { useEffect, useState } from "react";

function App() {
  const API_BASE = import.meta.env.VITE_API_URL;

  const [health, setHealth] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then(res => res.json())
      .then(data => setHealth(data.status));

    fetch(`${API_BASE}/api/users`)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Frontend</h1>

      <h3>Backend Status:</h3>
      <p>{health}</p>

      <h3>Users:</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

