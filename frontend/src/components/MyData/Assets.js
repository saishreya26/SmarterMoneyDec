import React, { useState } from "react";
import "../../styles/Forms.css";

function Assets() {
  const [form, setForm] = useState({
    type: "Cash",
    name: "",
    value: "",
    currency: "INR",
  });

  const token = localStorage.getItem("token"); // ✅ JWT token

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("No user logged in!");

    try {
      const response = await fetch("http://localhost:5000/users/assets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name,
          value: parseFloat(form.value),
          type: form.type,
          currency: form.currency,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message || "Asset added successfully!");
        setForm({ type: "Cash", name: "", value: "", currency: "INR" });
      } else {
        alert(data.error || "Failed to add asset");
      }
    } catch (error) {
      console.error("Error adding asset:", error);
      alert("Error adding asset. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Asset</h2>
      <form onSubmit={handleSubmit}>
        {/* Asset Type */}
        <label>Asset Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Cash">Cash</option>
          <option value="Stocks">Stocks</option>
          <option value="Bonds">Bonds</option>
          <option value="Real Estate">Real Estate</option>
          <option value="Crypto">Crypto</option>
          <option value="Other">Other</option>
        </select>

        {/* Asset Name */}
        <label>Asset Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="e.g. TCS, Bitcoin, Land, etc."
          onChange={handleChange}
          required
        />

        {/* Asset Value */}
        <label>Asset Value</label>
        <input
          type="number"
          name="value"
          value={form.value}
          placeholder="Enter value"
          onChange={handleChange}
          required
        />

        {/* Currency */}
        <label>Currency</label>
        <select name="currency" value={form.currency} onChange={handleChange}>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="CAD">CAD</option>
          <option value="AUD">AUD</option>
        </select>

        <button type="submit" className="btn">
          Add Asset
        </button>
      </form>
    </div>
  );
}

export default Assets;
