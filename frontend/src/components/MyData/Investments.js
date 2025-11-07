import React, { useState } from "react";
import axios from "axios";
import "../../styles/Forms.css";

function Investments() {
  const [investment, setInvestment] = useState({
    category: "", // SIP or Stock
    name: "",
    amount: "",
    date: "",
    returns: ""
  });

  const handleChange = (e) => {
    setInvestment({ ...investment, [e.target.name]: e.target.value });
  };

  const saveInvestment = async () => {
    try {
      const res = await axios.post("http://localhost:5000/users/investments", investment, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      },
    });

      alert(res.data.message);
    } catch (error) {
      alert("Error saving investment");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Investment</h2>

      {/* Investment Type (Dropdown) */}
      <label>Investment Type</label>
      <select
        name="category"
        value={investment.category}
        onChange={handleChange}
      >
        <option value="">Select Type</option>
        <option value="SIP">SIP</option>
        <option value="Stock">Stock</option>
      </select>

      {/* Investment Name */}
      <label>Name of Mutual Fund / Stock</label>
      <input
        name="name"
        placeholder="e.g. HDFC Equity Fund or TCS Ltd"
        onChange={handleChange}
        value={investment.name}
      />

      {/* Amount */}
      <label>Investment Amount (₹)</label>
      <input
        name="amount"
        type="number"
        placeholder="Enter amount"
        onChange={handleChange}
        value={investment.amount}
      />

      {/* Date of Investment */}
      <label>Date of Investment</label>
      <input
        name="date"
        type="date"
        onChange={handleChange}
        value={investment.date}
      />

      {/* Expected Returns */}
      <label>Expected Returns (%)</label>
      <input
        name="returns"
        type="number"
        placeholder="e.g. 10"
        onChange={handleChange}
        value={investment.returns}
      />

      <button className="btn" onClick={saveInvestment}>
        Save Investment
      </button>
    </div>
  );
}

export default Investments;
