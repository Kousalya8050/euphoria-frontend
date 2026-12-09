import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaPenNib } from "react-icons/fa6";
import "./AdminLogin.css";
import "./AdminLoginModern.css";
import logo from "./assets/header/320px90pxwithoutbackground.png";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Admin Login | MindWork360";
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "Pass,1234") {
      localStorage.setItem("admin_logged_in", true);
      navigate("/create-blog");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="admin-login-container al-page">
    <div className="al-shell">
    <aside className="al-panel">
      <div className="al-panel__inner">
        <span className="al-panel__logo">
          <img src={logo} alt="MindWork360" title="MindWork360" />
        </span>
        <span className="al-eyebrow">Admin area</span>
        <p className="al-panel__title">
          Write, publish and <em>share</em>.
        </p>
        <p className="al-panel__text">
          Sign in with your admin credentials to create and manage MindWork360 blog posts.
        </p>
      </div>
    </aside>
    <div className="login-container al-main">
      <div className="login-box al-card">
        <span className="al-card__icon"><FaUserShield aria-hidden="true" /></span>
        <h2 className="login-title">Admin Login</h2>
        <p className="al-card__text">
          <FaPenNib aria-hidden="true" /> For site administrators
        </p>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            className="login-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
    </div>
    </div>
  );
}

export default AdminLogin;
