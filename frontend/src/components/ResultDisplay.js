import React from 'react';

function ResultDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="result-section">
      <h2>Investment Recommendation</h2>
      <p>{result.description}</p>

      <table>
        <thead>
          <tr>
            <th>Asset Class</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(result.allocation).map(([key, value]) => (
            <tr key={key}>
              <td>{key}</td>
              <td>₹{value.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="result-section">
        <h3>Monthly Savings</h3>
        <p>
          To reach ₹{(result.monthly_savings * result.time_horizon_years * 12 + result.current_amount).toLocaleString('en-IN')} in {result.time_horizon_years} years,
          you need to save ₹{result.monthly_savings.toFixed(2)} per month.
        </p>
      </div>
    </div>
  );
}

export default ResultDisplay;
