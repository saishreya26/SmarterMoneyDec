import React, { useState } from 'react';
import '../../styles/Calculators.css';

function SIPCalculator() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);
  const [result, setResult] = useState(null);

  const calculateSIP = () => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const futureValue = amount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    setResult(futureValue);
  };

  return (
    <div className="calculator-container">
      <h2>📈 SIP Calculator</h2>
      <label>Monthly SIP Amount (₹)</label>
      <input className="form-control" type="number" value={amount} onChange={(e) => setAmount(+e.target.value)} placeholder="e.g., 5000" />
      <label>Investment Duration (Years)</label>
      <input className="form-control" type="number" value={years} onChange={(e) => setYears(+e.target.value)} placeholder="e.g., 20" />
      <label>Expected Return (%)</label>
      <input className="form-control" type="number" value={rate} onChange={(e) => setRate(+e.target.value)} placeholder="e.g., 12" />
      <button className="calculator-button" onClick={calculateSIP}>Calculate</button>
      {result && (
        <div className="results-container">
          <h3>Result</h3>
          <p><strong>Future Value:</strong> <span className="big-number">₹{result.toFixed(2)}</span></p>
        </div>
      )}
    </div>
  );
}

export default SIPCalculator;
