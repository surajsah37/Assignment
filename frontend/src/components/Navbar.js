import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav style={{ padding: 10, background: "#222", color: "#fff" }}>
      <Link to="/home" style={{ color: "#fff", marginRight: 15 }}>
        Sweet Shop
      </Link>

      {token && (
        <button onClick={logout} style={{ cursor: "pointer" }}>
          Logout
        </button>
      )}
    </nav>
  );
}
