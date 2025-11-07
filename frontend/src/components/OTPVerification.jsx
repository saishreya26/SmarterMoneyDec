import React, { useState } from "react";
import axios from "axios";

function OTPVerification({ userData, onVerified }) {
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    try {
      await axios.post("http://localhost:5000/verify-otp", {
        email: userData.email,
        otp: otp,
        name: userData.name,
        phone: userData.phone
      });
      alert("OTP Verified & Registration Complete!");
      onVerified();
    } catch (error) {
      console.error(error);
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Verify OTP</h2>
      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <button onClick={handleVerify} style={{ padding: "10px", marginLeft: "10px", background: "#28a745", color: "#fff", border: "none" }}>
        Verify
      </button>
    </div>
  );
}

export default OTPVerification;
