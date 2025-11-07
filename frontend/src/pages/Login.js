import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", form, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.status === 200) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userEmail", form.email);
        navigate("/dashboard_summary");
      } else {
        setError(res.data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      setError("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      {error && <p className="error-text">{error}</p>}
      <button className="btn" onClick={loginUser}>
        Login
      </button>

      {/* ✅ Keep both links INSIDE the same container */}
      <div className="redirect-section">
        <p className="redirect-text">
          Don’t have an account? <a href="/register">Register here</a>
        </p>
        <p className="redirect-text">
          <a href="/forgot-password">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
