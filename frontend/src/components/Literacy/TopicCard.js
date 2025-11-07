import React from "react";

const TopicCard = ({ topic, completed, onSelect, isSelected }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-4 border rounded-xl shadow-md hover:shadow-lg transition cursor-pointer ${
        isSelected ? "border-blue-500" : "border-gray-300"
      }`}
    >
      <h2 className="text-xl font-semibold">{topic.title}</h2>
      <p className="text-sm text-gray-600">{topic.description}</p>
      <p className="text-xs mt-2">Difficulty: {topic.difficulty}</p>

      {completed ? (
        <p className="text-green-600 font-bold mt-2">✅ Completed</p>
      ) : (
        <p className="text-yellow-600 font-medium mt-2">In Progress</p>
      )}
    </div>
  );
};

export default TopicCard;
