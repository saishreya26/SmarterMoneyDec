import React, { useState } from 'react';
import '../../styles/Calculators.css';

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTerm, setLoanTerm] = useState(20);
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    const n = loanTerm * 12;
    const r = interestRate / 12 / 100;
    const emiVal = loanAmount * r * (Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(emiVal);
  };

  return (
    <div className="calculator-container">
      <h2>💸 EMI Calculator</h2>
      <label>Loan Amount (₹)</label>
      <input className="form-control" type="number" value={loanAmount} onChange={(e) => setLoanAmount(+e.target.value)} placeholder="e.g., 1000000" />
      <label>Interest Rate (%)</label>
      <input className="form-control" type="number" value={interestRate} onChange={(e) => setInterestRate(+e.target.value)} placeholder="e.g., 8.5" />
      <label>Loan Term (Years)</label>
      <input className="form-control" type="number" value={loanTerm} onChange={(e) => setLoanTerm(+e.target.value)} placeholder="e.g., 20" />
      <button className="calculator-button" onClick={calculateEMI}>Calculate EMI</button>
      {emi && (
        <div className="results-container">
          <h3>Result</h3>
          <p><strong>Monthly EMI:</strong> <span className="big-number">₹{emi.toFixed(2)}</span></p>
        </div>
  )}
</div>

  );
}

export default EMICalculator;
