import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ user, setUser, children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#111827", color: "white" }}>
        <Navbar user={user} setUser={setUser} />
        <div style={{ padding: "2rem" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;