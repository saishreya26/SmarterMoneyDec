import React, { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

// Components
import ProgressBar from "../components/Literacy/ProgressBar";
import TopicCard from "../components/Literacy/TopicCard";
import Quiz from "../components/Literacy/Quiz";

// API helpers
import {
  getContent,
  getUserProgress,
  getQuizzesByDifficulty,
} from "../services/api";

function FinancialLiteracy() {
  const [content, setContent] = useState([]);
  const [progress, setProgress] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState("Beginner");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contentRes, progressRes, quizRes] = await Promise.all([
          getContent(difficulty),
          getUserProgress(),
          getQuizzesByDifficulty(difficulty),
        ]);

        setContent(contentRes.data || []);
        setProgress(progressRes.data || []);
        setQuizzes(quizRes.data || []);
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [difficulty]);

  if (loading) return <p>Loading...</p>;

  // ✅ Normalize progress
  const normalizeProgressIds = (progressArr = []) =>
    progressArr
      .map((p) =>
        typeof p === "string"
          ? p
          : p.topic_id || p.content_id || p.completed || null
      )
      .filter(Boolean);

  const normalizedProgress = normalizeProgressIds(progress);
  const topicIds = content.map((c) => c._id);
  const matchedCompletedCount = topicIds.filter((id) =>
    normalizedProgress.includes(id)
  ).length;

  const totalTopics = topicIds.length;
  const completionPercent =
    totalTopics > 0
      ? Math.round((matchedCompletedCount / totalTopics) * 100)
      : 0;

  return (
    <div className="App">
      <h1>📚 Financial Literacy Resources</h1>
      <p>Boost your financial knowledge with structured learning modules!</p>

      {/* ✅ Progress Bar */}
      <div style={{ width: "60%", margin: "20px auto" }}>
        <ProgressBar progress={completionPercent} />
        <p style={{ textAlign: "center", marginTop: "8px" }}>
          {matchedCompletedCount} of {totalTopics} completed —{" "}
          {completionPercent}% Completed
        </p>
      </div>

      {/* ✅ Difficulty Buttons */}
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

      {/* ✅ Topic Grid */}
      <div className="topic-grid" style={{ marginTop: "30px" }}>
        {content.length > 0 ? (
          content.map((topic) => (
            <div key={topic._id} className="topic-card-wrapper">
              <TopicCard
                topic={topic}
                completed={normalizedProgress.includes(topic._id)}
              />
              <Link
                to={`/content/${topic._id}`}
                className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {normalizedProgress.includes(topic._id)
                  ? "Review"
                  : "Start Learning"}
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600">
            No topics available for {difficulty} level yet.
          </p>
        )}
      </div>

      {/* ✅ Quiz Section */}
      <div className="quiz-section" style={{ marginTop: "60px" }}>
        <h2 className="text-2xl font-bold text-center mb-4">
          🧠 {difficulty} Quizzes
        </h2>

        {quizzes.length > 0 ? (
          quizzes.map((quiz) => (
            <div
              key={quiz.topic_id}
              className="quiz-container mb-6 p-4 border rounded-lg shadow-md"
            >
              <h3 className="font-semibold text-lg mb-2">{quiz.title}</h3>
              <Quiz topicId={quiz.topic_id} />
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600">
            No quizzes available for {difficulty} level yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default FinancialLiteracy;
