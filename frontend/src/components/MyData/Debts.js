import React, { useState, useEffect } from "react";
import "../../styles/Forms.css";

function Debts() {
  const userEmail = localStorage.getItem("userEmail");
  const [form, setForm] = useState({
    name: "",
    type: "Credit Card",
    amount: "",
    interest: "",
  });
  const [debts, setDebts] = useState([]);

  const debtTypes = [
    "Credit Card",
    "Mortgage",
    "Student Loan",
    "Auto Loan",
    "Personal Loan",
    "Other",
  ];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const fetchDebts = async () => {
    if (!userEmail) return;
    try {
      const res = await fetch(`http://localhost:5000/users/debts`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      setDebts(data);
    } catch (err) {
      console.error("Error fetching debts:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userEmail) return alert("No user logged in!");

    try {
      const res = await fetch(`http://localhost:5000/users/debts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      alert(data.message);
      setForm({ name: "", type: "Credit Card", amount: "", interest: "" });
      fetchDebts();
    } catch (err) {
      console.error("Error adding debt:", err);
      alert("Failed to add debt.");
    }
  };

  const handleDelete = async (name) => {
    if (!userEmail) return;
    try {
      const res = await fetch(`http://localhost:5000/users/debts/${name}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      alert(data.message);
      fetchDebts();
    } catch (err) {
      console.error("Error deleting debt:", err);
      alert("Failed to delete debt.");
    }
  };

  useEffect(() => {
    if (userEmail) fetchDebts();
  }, [userEmail]);

  return (
    <div className="form-container">
      <h2 className="form-title">💳 Debts</h2>

      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          name="name"
          placeholder="Debt Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select name="type" value={form.type} onChange={handleChange}>
          {debtTypes.map((t, idx) => (
            <option key={idx}>{t}</option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="interest"
          placeholder="Interest (%)"
          step="0.1"
          value={form.interest}
          onChange={handleChange}
          required
        />

        <button type="submit" className="form-button">
          Add Debt
        </button>
      </form>

      <h3 className="form-subtitle">Your Debts</h3>

      {debts.length === 0 ? (
        <p className="no-data">No debts added yet.</p>
      ) : (
        <ul className="data-list">
          {debts.map((d, idx) => (
            <li key={idx} className="data-item">
              <b>{d.name}</b> — {d.type} — ₹{d.amount} — {d.interest_rate}%
              <button
                onClick={() => handleDelete(d.name)}
                className="delete-button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Debts;
