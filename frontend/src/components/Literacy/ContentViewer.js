import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getContentById, updateProgress } from "../../services/api";

const ContentViewer = () => {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (id) {
      getContentById(id)
        .then((res) => {
          setContent(res.data);
        })
        .catch((err) => console.error("Error fetching content:", err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleComplete = async () => {
    try {
      await updateProgress(id);
      setCompleted(true);
      alert("✅ Marked as complete!");
    } catch (error) {
      console.error("Error updating progress:", error);
      alert("Failed to update progress. Please try again.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!content) return <p className="text-center mt-10">No content found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md mt-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-800 text-center">
        {content.title}
      </h1>

      <p className="text-gray-600 mb-6 text-center">{content.description}</p>

      {/* Loop through materials */}
      {content.materials.map((item, index) => {
        if (item.type === "video") {
          const videoId = item.url.split("v=")[1]?.split("&")[0];
          const embedUrl = `https://www.youtube.com/embed/${videoId}`;

          return (
            <div key={index} className="mb-6 text-center">
              <iframe
                width="100%"
                height="400"
                src={embedUrl}
                title={content.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-xl shadow-md"
              ></iframe>
            </div>
          );
        }

        if (item.type === "article") {
          return (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg shadow-sm mb-4 leading-relaxed"
            >
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                📘 Article
              </h2>
              <p className="text-gray-800 whitespace-pre-line">{item.text}</p>
            </div>
          );
        }

        return null;
      })}

      {/* ✅ Complete Button */}
      <div className="text-center mt-6">
        <button
          onClick={handleComplete}
          disabled={completed}
          className={`px-6 py-2 rounded-lg text-white ${
            completed
              ? "bg-green-500 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {completed ? "✅ Completed" : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
};

export default ContentViewer;
