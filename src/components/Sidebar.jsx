import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div>
        <h2>🚀 TaskApp</h2>

        <ul>
          <li>🏠 Dashboard</li>
          <li>📝 Tareas</li>
          <li>⚙ Configuración</li>
        </ul>
      </div>

      <small style={{ opacity: 0.5 }}>
        v1.0
      </small>
    </div>
  );
}

export default Sidebar;