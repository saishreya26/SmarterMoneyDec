import React, { useState } from 'react';
import axios from 'axios';
import '../../styles/Calculators.css';

function FIRECalculator() {
  const [inputs, setInputs] = useState({
  current_age: 30,
  retirement_age: 45,
  life_expectancy: 85,
  current_annual_expenses: 600000,
  current_savings: 1000000,
  expected_inflation: 6,
  expected_return_pre: 12,
  expected_return_post: 8,
  withdrawal_rate: 4
});

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: parseFloat(e.target.value) });
  };

  const calculateFIRE = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/fire', inputs);
      setResult(res.data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="calculator-container">
      <h2>🔥 FIRE Calculator</h2>
      <div className="calculator-grid">
        {Object.entries(inputs).map(([key, value]) => (
          <div className="calculator-column" key={key}>
            <label>{key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</label>
            <input
              className="form-control"
              type="number"
              name={key}
              value={value}
              onChange={handleChange}
              step="any"
            />
          </div>
        ))}
      </div>
      <button className="calculator-button" onClick={calculateFIRE}>Calculate</button>

      {result && (
        <div className="results-container">
          <h3>Result</h3>
          <p><strong>FIRE Number:</strong> <span className="big-number">₹{result.fire_number.toLocaleString()}</span></p>
          <p><strong>Monthly Savings Required:</strong> ₹{result.monthly_savings.toFixed(2)}</p>
          <p><strong>Expenses at Retirement:</strong> ₹{result.expenses_at_retirement.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default FIRECalculator;
