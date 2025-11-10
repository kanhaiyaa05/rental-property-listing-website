import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";
import "../styles/App.css";
import "../styles/Login.css"; // Modal styles included here

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAdminClick = () => {
    if (user?.role === "admin") {
      navigate("/add-property");
    } else {
      setShowLogin(true); // Show popup modal
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.role === "admin") {
        login(data);
        setShowLogin(false);
        navigate("/add-property");
      } else {
        alert("❌ Invalid admin credentials!");
      }
    } catch (err) {
      alert("⚠️ Login failed! Please try again.");
    }
  };

  return (
    <>
      {/* 🌐 NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="nav-logo">🏡 RentEase</Link>
          <Link to="/" className="nav-link">Home</Link>
          <button className="nav-btn" onClick={handleAdminClick}>
            ➕ Add Property
          </button>
        </div>

        <div className="nav-right">
          {user ? (
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
        </div>
      </nav>

      {/* 🔑 ADMIN LOGIN POPUP */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setShowLogin(false)}>✖</button>

            <h2 className="modal-title">🔑 Admin Login</h2>
            <p className="modal-subtitle">Enter credentials to manage properties</p>

            <form className="modal-form" onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="modal-btn">Login</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
