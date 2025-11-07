// src/components/ProgressBar.js
import React from "react";

const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full bg-gray-300 rounded-lg h-4 mt-2">
      <div
        className="bg-blue-600 h-4 rounded-lg"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
