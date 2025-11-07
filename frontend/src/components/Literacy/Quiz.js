// src/components/Literacy/Quiz.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/Quiz.css";

function Quiz({ topicId }) {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://127.0.0.1:5000/quiz/${topicId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQuiz(res.data);
      } catch (err) {
        console.error("Error loading quiz:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [topicId]);

  const handleSelect = (qIndex, option) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: option }));
  };

  const handleSubmit = async () => {
    if (!quiz) return;

    const answerIndexes = quiz.questions.map((q, i) =>
      q.options.indexOf(answers[i])
    );

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `http://127.0.0.1:5000/quiz/${topicId}/submit`,
        { answers: answerIndexes },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setScore(res.data.score);
      setSubmitted(true);
      alert(`✅ Quiz submitted! You scored ${res.data.score}/${quiz.questions.length}`);
    } catch (err) {
      console.error("Error submitting quiz:", err);
    }
  };

  if (loading) return <p>Loading Quiz...</p>;
  if (!quiz) return <p>No quiz available for this topic.</p>;

  return (
    <div className="quiz-container">
      <h2 className="quiz-title">{quiz.title}</h2>

      {quiz.questions.map((q, i) => {
        const correctOption = q.options[q.answer];
        return (
          <div key={i} className="quiz-question">
            <p className="question-text">
              {i + 1}. {q.question}
            </p>
            <div className="options">
              {q.options.map((opt, j) => {
                const isSelected = answers[i] === opt;
                const isCorrect = submitted && opt === correctOption;
                const isWrong =
                  submitted && isSelected && opt !== correctOption;

                return (
                  <button
                    key={j}
                    className={`option-btn ${isSelected ? "selected" : ""} ${
                      isCorrect ? "correct" : ""
                    } ${isWrong ? "wrong" : ""}`}
                    onClick={() => handleSelect(i, opt)}
                    disabled={submitted}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {!submitted ? (
        <button className="submit-btn" onClick={handleSubmit}>
          Submit Quiz
        </button>
      ) : (
        <div className="score-display">
          <p>
            ✅ You scored {score} out of {quiz.questions.length}
          </p>
        </div>
      )}
    </div>
  );
}

export default Quiz;
