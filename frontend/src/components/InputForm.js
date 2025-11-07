import React, { useState } from 'react';
import axios from 'axios';

function InputForm({ setResult }) {
  const [formData, setFormData] = useState({
    current_amount: 100000,
    goal_amount: 500000,
    time_horizon: 'long',
    risk_tolerance: 5,
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await axios.post(`${process.env.REACT_APP_API_URL}/recommend`, {
      ...formData,
      risk_tolerance: parseInt(formData.risk_tolerance),
      current_amount: parseFloat(formData.current_amount),
      goal_amount: parseFloat(formData.goal_amount)
    });
    setResult(res.data);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label>Current Amount (₹)</label>
      <input type="number" name="current_amount" value={formData.current_amount} onChange={handleChange} required />

      <label>Goal Amount (₹)</label>
      <input type="number" name="goal_amount" value={formData.goal_amount} onChange={handleChange} required />

      <label>Time Horizon</label>
      <select name="time_horizon" onChange={handleChange} value={formData.time_horizon}>
        <option value="short">Short-term (&lt;5 years)</option>
        <option value="long">Long-term (5+ years)</option>
      </select>

      <label>Risk Tolerance (1-10)</label>
      <input type="range" name="risk_tolerance" min="1" max="10" value={formData.risk_tolerance} onChange={handleChange} />

      <button type="submit">Generate Recommendations</button>
    </form>
  );
}

export default InputForm;
