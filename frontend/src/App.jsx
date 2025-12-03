import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const loadTasks = () => {
    fetch(API + "/tasks")
      .then((r) => r.json())
      .then(setTasks);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const add = () => {
    if (!text.trim()) return;

    fetch(API + "/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: text }),
    })
      .then(() => {
        setText("");
        loadTasks();
      });
  };

  const remove = (id) => {
    fetch(API + "/tasks/" + id, {
      method: "DELETE",
    }).then(loadTasks);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Tareas</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nueva tarea"
      />

      <button onClick={add}>Agregar</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
                <span
                    onClick={() => toggle(t)}
                    style={{
                        textDecoration: t.completed ? "line-through" : "none",
                        cursor: "pointer",
                    }}
                >
                    {t.title}
                </span>
            <button onClick={() => remove(t.id)}> ❌ </button>
          </li>
        ))}
      </ul>
    </div>
  );

  const toggle = (task) => {
  fetch(API + "/tasks/" + task.id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !task.completed }),
  }).then(loadTasks);
};

}



