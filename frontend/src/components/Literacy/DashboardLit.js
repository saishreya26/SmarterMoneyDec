import React, { useEffect, useState } from "react";
import { getContent, getUserProgress } from "../../services/api";
import TopicCard from "./TopicCard";
import "../../styles/DashboardLit.css";

const DashboardLit = () => {
  const [difficulty, setDifficulty] = useState("Beginner");
  const [topics, setTopics] = useState([]);
  const [progress, setProgress] = useState([]);
  const userId = "USER123"; // mock user

  useEffect(() => {
    getContent(difficulty).then((res) => setTopics(res.data));
    getUserProgress(userId).then((res) => setProgress(res.data));
  }, [difficulty]);

  const isCompleted = (contentId) => {
    return progress.some(
      (p) => p.content_id === contentId && p.status === "completed"
    );
  };

  return (
    <div className="dashboardlit-container">
      <h2 className="dashboardlit-title">📘 Financial Education</h2>

      <div className="difficulty-buttons">
        {["Beginner", "Intermediate", "Advanced"].map((level) => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`difficulty-btn ${
              difficulty === level ? "active" : ""
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="topic-grid">
        {topics.map((topic) => (
          <TopicCard
            key={topic._id}
            topic={topic}
            completed={isCompleted(topic._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default DashboardLit;
