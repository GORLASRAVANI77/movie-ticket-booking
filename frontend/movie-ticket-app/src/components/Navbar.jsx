import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaFilm, FaTicketAlt, FaUserShield, FaChartLine, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";

export default function Navbar() {
  const navigate = useNavigate();
  const role = (localStorage.getItem("userRole") || "").toLowerCase();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const isLoggedIn = Boolean(currentUser || role);
  const isAdmin = role === "admin" || String(currentUser?.role || "").toUpperCase() === "ADMIN";

  const logout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <h2 className="logo">CineBook</h2>

      <nav className="nav-links">
        <Link to="/"><FaHome /> Home</Link>
        <Link to="/movies"><FaFilm /> Movies</Link>
        <Link to="/dashboard"><FaChartLine /> Dashboard</Link>
        <Link to="/booking"><FaTicketAlt /> Bookings</Link>
        {isAdmin ? <Link to="/admin"><FaUserShield /> Admin</Link> : null}
        {isLoggedIn ? (
          <button type="button" className="nav-btn" onClick={logout}><FaSignOutAlt /> Logout</button>
        ) : (
          <Link to="/login"><FaSignInAlt /> Login</Link>
        )}
      </nav>
    </header>
  );
}
