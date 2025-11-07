import React, { useState } from "react";
import axios from "axios";
import "../styles/ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async () => {
    try {
      const res = await axios.post("http://localhost:5000/forgot-password", {
        email,
        new_password: newPassword,
      });

      if (res.status === 200) {
        setMessage("Password updated successfully! You can now log in.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error resetting password. Please check your email.");
    }
  };

  return (
    <div className="forgot-container">
      <h2>Forgot Password</h2>
      <input
        type="email"
        placeholder="Enter registered email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button onClick={handleReset}>Reset Password</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default ForgotPassword;
