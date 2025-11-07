import React, { useState } from 'react';
import '../../styles/Calculators.css';

function SWPCalculator() {
  const [initial, setInitial] = useState(5000000);
  const [withdrawal, setWithdrawal] = useState(20000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(25);
  const [finalBalance, setFinalBalance] = useState(null);

  const calculateSWP = () => {
    let balance = initial;
    const r = rate / 100 / 12;
    for (let i = 0; i < years * 12; i++) {
      balance = balance * (1 + r) - withdrawal;
      if (balance <= 0) {
        setFinalBalance(0);
        return;
      }
    }
    setFinalBalance(balance);
  };

  return (
    <div className="calculator-container">
      <h2>💼 SWP Calculator</h2>
      <label>Initial Investment (₹)</label>
      <input className="form-control" type="number" value={initial} onChange={(e) => setInitial(+e.target.value)} placeholder="e.g., 1000000" />
      <label>Monthly Withdrawal (₹)</label>
      <input className="form-control" type="number" value={withdrawal} onChange={(e) => setWithdrawal(+e.target.value)} placeholder="e.g., 10000" />
      <label>Annual Return Rate (%)</label>
      <input className="form-control" type="number" value={rate} onChange={(e) => setRate(+e.target.value)} placeholder="e.g., 8" />
      <label>Withdrawal Period (Years)</label>
      <input className="form-control" type="number" value={years} onChange={(e) => setYears(+e.target.value)} placeholder="e.g., 15" />
      <button className="calculator-button" onClick={calculateSWP}>Calculate</button>
      {finalBalance !== null && (
        <div className="results-container">
          <h3>Result</h3>
          <p><strong>Final Balance:</strong> <span className="big-number">₹{finalBalance.toFixed(2)}</span></p>
        </div>
        )}
    </div>
  );
}

export default SWPCalculator;
