import { useState } from "react";

function Bienvenido({ user, setUser, tareas, setTareas }) {
  const [nuevaTarea, setNuevaTarea] = useState("");

  const cerrarSesion = () => {
    setUser("");
  };

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;

    const tarea = {
      id: Date.now(),
      nombre: nuevaTarea,
      estado: "todo"
    };

    setTareas([...tareas, tarea]);
    setNuevaTarea("");
  };

  const eliminarTarea = (id) => {
    const nuevas = tareas.filter(t => t.id !== id);
    setTareas(nuevas);
  };

  return (
    <div style={{ width: "100%" }}>
      <h1>Bienvenido 👋</h1>
      <h2>Hola {user}</h2>

      <button onClick={cerrarSesion}>Cerrar sesión</button>

      <hr style={{ margin: "2rem 0" }} />

      <h3>Mis tareas</h3>

      <input
        type="text"
        placeholder="Nueva tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />

      <button onClick={agregarTarea}>Agregar</button>

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            {tarea.nombre}
            <button onClick={() => eliminarTarea(tarea.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Bienvenido;