import React, { useState } from "react";
import "../../styles/Forms.css";

function Transactions() {
  const [form, setForm] = useState({
    transaction_date: "",
    description: "",
    transaction_type: "Income",
    amount: "",
    category: "Other",
  });
  const [file, setFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState("");

  const categoryOptions = {
    Income: ["Salary", "Bonus", "Interest", "Dividends", "Rental", "Side Hustle", "Other"],
    Expense: ["Housing", "Transportation", "Food", "Utilities", "Insurance", "Healthcare", "Entertainment", "Shopping", "Education", "Personal Care", "Other"],
    Investment: ["Stocks", "Bonds", "Mutual Funds", "ETFs", "Crypto", "Real Estate", "Retirement", "Other"],
    Transfer: ["To Savings", "From Savings", "Between Accounts", "Other"]
  };

  const token = localStorage.getItem("token");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/users/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      alert(data.message);
      setForm({
        transaction_date: "",
        description: "",
        transaction_type: "Income",
        amount: "",
        category: "Other",
      });
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return alert("Please select a file first!");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("http://localhost:5000/users/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        setUploadMessage(`❌ Upload failed: ${errData.message || res.statusText}`);
        return;
      }

      const data = await res.json();
      setUploadMessage(`✅ ${data.message}`);
      setFile(null);
    } catch (err) {
      console.error("Error uploading file:", err);
      setUploadMessage("❌ Upload failed. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Record Transaction</h2>

      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="date"
          name="transaction_date"
          value={form.transaction_date}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
          className="form-input"
        />

        <select
          name="transaction_type"
          value={form.transaction_type}
          onChange={handleChange}
          className="form-select"
        >
          <option>Income</option>
          <option>Expense</option>
          <option>Investment</option>
          <option>Transfer</option>
        </select>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="form-select"
        >
          {categoryOptions[form.transaction_type].map((c, i) => (
            <option key={i}>{c}</option>
          ))}
        </select>

        <button type="submit" className="form-button">Add</button>
      </form>

      <div className="upload-section">
        <h3 className="upload-title">Upload GPay File</h3>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="form-input-file"
        />
        <button onClick={handleFileUpload} className="form-button">Upload</button>

        {uploadMessage && (
          <p className={`upload-message ${uploadMessage.startsWith("✅") ? "success" : "error"}`}>
            {uploadMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default Transactions;
