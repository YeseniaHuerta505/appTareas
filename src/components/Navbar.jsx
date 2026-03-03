import "./Navbar.css";

function Navbar({ user, setUser }) {
  const cerrarSesion = () => {
    setUser("");
  };

  return (
    <div className="navbar">
      <h3>Bienvenida, {user} 👋</h3>
      <button className="logout-btn" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Navbar;