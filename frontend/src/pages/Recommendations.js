import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "../styles/Recommendations.css"; // 👈 new CSS file

export default function Recommendations() {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/users/recommendations", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => setData({ error: err.message }));
  }, [token]);

  if (!data) return <div className="loading">Loading your financial insights...</div>;
  if (data.error) return <div className="error">Error: {data.error}</div>;

  const analysis = data.analysis || {};

  return (
    <div className="recommendations-container">
      <h1 className="title">💼 Personalized Financial Insights</h1>

      {/* AI Recommendations */}
      <section className="ai-section">
        <h2 className="section-title">🤖 AI-Powered Personalized Tips</h2>
        <div className="ai-card">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {typeof data.ai_tips === "string"
              ? data.ai_tips.replace(/##/g, "###")
              : JSON.stringify(data.ai_tips, null, 2)}
          </ReactMarkdown>
        </div>
      </section>

      {/* Spending Analysis */}
      <section className="spending-section">
        <h2 className="section-title">📊 Spending Analysis</h2>

        <div className="analysis-grid">
          <div className="analysis-card gradient-blue">
            <h3>Avg Monthly Spend</h3>
            <p>₹{analysis.avg_monthly_spend?.toLocaleString() || 0}</p>
          </div>

          <div className="analysis-card gradient-purple">
            <h3>Avg Transaction Amount</h3>
            <p>₹{analysis.avg_tx_amount?.toLocaleString() || 0}</p>
          </div>

          <div className="analysis-card gradient-green">
            <h3>Transaction Frequency</h3>
            <p>{analysis.tx_frequency_per_month?.toFixed(1) || 0} /month</p>
          </div>

          <div className="analysis-card gradient-orange">
            <h3>Last Month Spend</h3>
            <p>₹{analysis.last_month_spend?.toLocaleString() || 0}</p>
          </div>

          <div className="analysis-card gradient-pink">
            <h3>Recency</h3>
            <p>{analysis.recency_days || 0} days ago</p>
          </div>
        </div>

        <div className="category-card">
          <h3>📂 Category Distribution</h3>
          {analysis.category_distribution ? (
            <div className="category-list">
              {Object.entries(analysis.category_distribution).map(([cat, val], i) => (
                <div key={i} className="category-item">
                  <span>{cat}</span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${(val * 100).toFixed(1)}%` }}
                    ></div>
                  </div>
                  <span className="percent">{(val * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No category data available.</p>
          )}
        </div>
      </section>
    </div>
  );
}
