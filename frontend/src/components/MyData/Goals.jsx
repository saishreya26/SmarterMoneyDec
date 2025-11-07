import React, { useState, useEffect } from "react";
import "../../styles/Forms.css";

function Goals() {
  const [form, setForm] = useState({
    goal_name: "",
    target_amount: "",
    current_amount: "",
    start_date: "",
    target_date: "",
    priority: "Medium",
    status: "Not Started",
  });

  const [goals, setGoals] = useState([]);
  const token = localStorage.getItem("token");

  const fetchGoals = async () => {
    try {
      const res = await fetch("http://localhost:5000/users/goals", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setGoals(data);
      else alert(data.error || "Failed to fetch goals");
    } catch (err) {
      console.error("Error fetching goals:", err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/users/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        setForm({
          goal_name: "",
          target_amount: "",
          current_amount: "",
          start_date: "",
          target_date: "",
          priority: "Medium",
          status: "Not Started",
        });
        fetchGoals();
      } else alert(data.error || "Failed to add goal");
    } catch (err) {
      console.error("Error adding goal:", err);
      alert("Failed to add goal");
    }
  };

  const handleUpdate = async (goal_name, current_amount, status) => {
    try {
      const res = await fetch(
        `http://localhost:5000/users/goals/${encodeURIComponent(goal_name)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ current_amount, status }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        fetchGoals();
      } else alert(data.error || "Failed to update goal");
    } catch (err) {
      console.error("Error updating goal:", err);
      alert("Failed to update goal");
    }
  };

  useEffect(() => {
    if (token) fetchGoals();
  }, [token]);

  return (
    <div className="form-container">
      <h2 className="form-title">🎯 Financial Goals</h2>

      <form onSubmit={handleSubmit} className="input-form">
        <input type="text" name="goal_name" placeholder="Goal Name" value={form.goal_name} onChange={handleChange} required />
        <input type="number" name="target_amount" placeholder="Target Amount" value={form.target_amount} onChange={handleChange} required />
        <input type="number" name="current_amount" placeholder="Current Amount" value={form.current_amount} onChange={handleChange} />
        <input type="date" name="start_date" value={form.start_date} onChange={handleChange} />
        <input type="date" name="target_date" value={form.target_date} onChange={handleChange} />
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button type="submit" className="form-button">Add Goal</button>
      </form>

      <h3 className="form-subtitle">Your Goals</h3>
      {goals.length === 0 ? (
        <p className="no-data">No goals added yet.</p>
      ) : (
        <ul className="data-list">
          {goals.map((goal, idx) => (
            <li key={idx} className="data-item">
              <b>{goal.goal_name}</b> — ₹{goal.current_amount} / ₹{goal.target_amount} — {goal.priority} — {goal.status}
              <GoalUpdater goal={goal} onUpdate={handleUpdate} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GoalUpdater({ goal, onUpdate }) {
  const [current, setCurrent] = useState(goal.current_amount);
  const [status, setStatus] = useState(goal.status);

  const handleSave = () => onUpdate(goal.goal_name, current, status);

  return (
    <div className="goal-updater">
      <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Not Started</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <button onClick={handleSave} className="update-button">Update</button>
    </div>
  );
}

export default Goals;
