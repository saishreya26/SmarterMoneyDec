import React, { useEffect, useState } from "react";
import { Pie, Line, Bar } from "react-chartjs-2";
import "../styles/Dashboard.css";
import LogoutButton from "../components/LogoutButton";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Title
);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [investments, setInvestments] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Fetch dashboard data
  useEffect(() => {
    fetch("http://localhost:5000/users/dashboard_summary", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject("Network error")))
      .then(setData)
      .catch((err) => console.error(err));
  }, [token]);

  // Fetch investments
  useEffect(() => {
    fetch("http://localhost:5000/users/investments", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject("Network error")))
      .then(setInvestments)
      .catch((err) => console.error("Investment fetch error:", err));
  }, [token]);

  if (!data)
    return (
      <div className="dashboard-loading">
        Loading your financial summary...
      </div>
    );

  const {
    transactions = [],
    goals = [],
    assets = [],
    debts = [],
    spending_summary = [],
  } = data;

  const userName = data.name || "User";

  // 📈 Transaction Line Chart
  const txLineData = {
    labels: transactions.map((t) => new Date(t.date).toLocaleDateString()),
    datasets: [
      {
        label: "Transaction Amount",
        data: transactions.map((t) => t.amount),
        fill: true,
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79,70,229,0.1)",
        tension: 0.4,
      },
    ],
  };

  // 💰 Assets Pie Chart
  const assetsPieData = {
    labels: assets.map((a) => a.name),
    datasets: [
      {
        data: assets.map((a) => a.value),
        backgroundColor: ["#60a5fa", "#34d399", "#fbbf24", "#f87171"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  // 💳 Debts Pie Chart
  const debtsPieData = {
    labels: debts.map((d) => d.name),
    datasets: [
      {
        data: debts.map((d) => d.amount),
        backgroundColor: ["#f87171", "#fbbf24", "#60a5fa", "#34d399"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  // 📈 Investments Pie Chart
  const investmentsPieData = {
    labels: investments.map((i) => i.name),
    datasets: [
      {
        data: investments.map((i) => i.amount),
        backgroundColor: ["#22c55e", "#3b82f6", "#a855f7", "#f59e0b"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  // 🎯 Goals Bar Chart
  const goalsBarData = {
    labels: goals.map((g) => g.goal_name),
    datasets: [
      {
        label: "Current Amount",
        data: goals.map((g) => g.current_amount),
        backgroundColor: "#6366f1",
      },
      {
        label: "Target Amount",
        data: goals.map((g) => g.target_amount),
        backgroundColor: "#a5b4fc",
      },
    ],
  };

  // 🧾 Spending by Category Chart
  const spendingCategoryData = {
    labels: spending_summary.map((s) => s.category),
    datasets: [
      {
        data: spending_summary.map((s) => s.total_spent),
        backgroundColor: [
          "#4f46e5",
          "#22c55e",
          "#f59e0b",
          "#ef4444",
          "#3b82f6",
          "#a855f7",
        ],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  const totalInvestments = investments.reduce(
    (sum, i) => sum + (i.amount || 0),
    0
  );

  return (
    <div className="dashboard-container">
      {/* Top bar */}
      <div className="dashboard-topbar">
        <button className="btn-data-entry" onClick={() => navigate("/my-data")}>
          ➕ Edit Data
        </button>
        <button
          className="btn-data-entry"
          onClick={() => navigate("/recommendations")}
        >
          💡 Recommendations
        </button>
      </div>
      <LogoutButton />

      <h1 className="dashboard-header">Welcome, {userName} 👋</h1>
      <p className="dashboard-subtitle">
        Here's an overview of your financial journey.
      </p>

      {/* Quick Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <h3>Total Transactions</h3>
          <p>{transactions.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Assets</h3>
          <p>
            ₹{assets
              .reduce((a, b) => a + (b.value || 0), 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Debt</h3>
          <p>
            ₹{debts
              .reduce((a, b) => a + (b.amount || 0), 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Investments</h3>
          <p>₹{totalInvestments.toLocaleString()}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="dashboard-grid">
        {/* Transactions Chart */}
        <div className="dashboard-block">
          <div className="block-header">📈 Transactions Over Time</div>
          <div className="chart-container">
            <Line
              data={txLineData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#f3f4f6" } },
                },
              }}
            />
          </div>
        </div>

        {/* Assets Pie */}
        <div className="dashboard-block">
          <div className="block-header">💰 Assets Distribution</div>
          <div className="chart-container">
            <Pie data={assetsPieData} />
          </div>
        </div>

        {/* Debts Pie */}
        <div className="dashboard-block">
          <div className="block-header">💳 Debts Distribution</div>
          <div className="chart-container">
            <Pie data={debtsPieData} />
          </div>
        </div>

        {/* Investments Pie */}
        <div className="dashboard-block">
          <div className="block-header">📊 Investments Distribution</div>
          <div className="chart-container">
            {investments.length > 0 ? (
              <Pie
                data={investmentsPieData}
                options={{
                  plugins: {
                    legend: { position: "bottom" },
                    tooltip: {
                      callbacks: {
                        label: function (context) {
                          const total = context.dataset.data.reduce(
                            (a, b) => a + b,
                            0
                          );
                          const value = context.parsed;
                          const percentage = ((value / total) * 100).toFixed(1);
                          return `${context.label}: ₹${value.toLocaleString()} (${percentage}%)`;
                        },
                      },
                    },
                  },
                  responsive: true,
                }}
              />
            ) : (
              <p className="no-data">No investment data available.</p>
            )}
          </div>
        </div>

        {/* Spending by Category */}
        <div className="dashboard-block">
          <div className="block-header">🧾 Spending by Category</div>
          <div className="chart-container">
            {spending_summary.length > 0 ? (
              <Pie
                data={spendingCategoryData}
                options={{
                  plugins: {
                    legend: { position: "bottom" },
                    tooltip: {
                      callbacks: {
                        label: function (context) {
                          const total = context.dataset.data.reduce(
                            (a, b) => a + b,
                            0
                          );
                          const value = context.parsed;
                          const percentage = ((value / total) * 100).toFixed(1);
                          return `${context.label}: ₹${value.toLocaleString()} (${percentage}%)`;
                        },
                      },
                    },
                  },
                  responsive: true,
                }}
              />
            ) : (
              <p className="no-data">No spending data available.</p>
            )}
          </div>
        </div>

        {/* Goals Progress */}
        <div className="dashboard-block wide">
          <div className="block-header">🎯 Goals Progress</div>
          <div className="chart-container">
            <Bar
              data={goalsBarData}
              options={{
                responsive: true,
                plugins: { legend: { position: "bottom" } },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
