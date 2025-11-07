import React, { useState } from "react";
import Login from "../pages/Login";
import "../styles/LoginWidget.css";

function LoginWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="login-widget-container">
      {isOpen && (
        <div className="login-popup">
          <Login />
        </div>
      )}
      <button className="login-button" onClick={() => setIsOpen(!isOpen)}>
        🔑
      </button>
    </div>
  );
}

export default LoginWidget;
