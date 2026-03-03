import "./Dashboard.css";
import Tareas from "./Tareas";

function Dashboard({ tareas, setTareas }) {
  return (
    <>
      <div className="cards">
        <Card titulo="Total tareas" valor={tareas.length} />
        <Card
          titulo="Completadas"
          valor={tareas.filter(t => t.estado === "done").length}
        />
      </div>

      <Tareas tareas={tareas} setTareas={setTareas} />
    </>
  );
}

function Card({ titulo, valor }) {
  return (
    <div className="card">
      <h4>{titulo}</h4>
      <h2>{valor}</h2>
    </div>
  );
}

export default Dashboard;