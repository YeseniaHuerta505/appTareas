import { useState } from "react";

function Tareas({ tareas, setTareas }) {
  const [nuevaTarea, setNuevaTarea] = useState("");

  const agregarTarea = () => {
    if (!nuevaTarea.trim()) return;

    const tarea = {
      id: Date.now(),
      nombre: nuevaTarea,
      estado: "todo"
    };

    setTareas([...tareas, tarea]);
    setNuevaTarea("");
  };

  const toggleEstado = (id) => {
    const nuevas = tareas.map(t =>
      t.id === id
        ? { ...t, estado: t.estado === "todo" ? "done" : "todo" }
        : t
    );
    setTareas(nuevas);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  return (
    <div>
      <h3>Mis tareas</h3>

      <div style={{ display: "flex", gap: "1rem" }}>
        <input
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <div style={{ marginTop: "2rem" }}>
        {tareas.map(t => (
          <div
            key={t.id}
            style={{
              background: "#1f2937",
              padding: "1rem",
              marginBottom: "1rem",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between"
            }}
          >
            <span
              style={{
                textDecoration:
                  t.estado === "done" ? "line-through" : "none"
              }}
            >
              {t.nombre}
            </span>

            <div>
              <button onClick={() => toggleEstado(t.id)}>
                ✔
              </button>
              <button onClick={() => eliminarTarea(t.id)}>
                ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tareas;