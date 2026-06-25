import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaPenNib, FaHome, FaPlusCircle, FaSignInAlt, FaUserPlus, FaSignOutAlt } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <FaPenNib /> BlogVerse
      </Link>

      <div className="nav-links">
        <Link to="/">
          <FaHome /> Home
        </Link>

        {user ? (
          <>
            <Link to="/create">
             <FaPlusCircle /> Write
            </Link>

            <span className="user-pill">
  👋 {user.username}
</span>

            <button className="logout-btn" onClick={logout}>
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <FaSignInAlt /> Login
            </Link>

            <Link to="/register">
              <FaUserPlus /> Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}