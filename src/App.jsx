import { useState } from "react";
import Login from './components/Login';
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import './App.css'

function App() {
  const [user, setUser] = useState("");
  const [tareas, setTareas] = useState([
    {
      id: 1,
      nombre: 'Aprender react',
      estado: 'todo'
    }  
  ]);

  return (
    <>
      {user.length === 0 ? (
        <Login setUser={setUser} />
      ) : (
        <Layout user={user} setUser={setUser}>
          <Dashboard tareas={tareas} setTareas={setTareas} />
        </Layout>
      )}
    </>
  );
}

export default App
