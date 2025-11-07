import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getContentById } from "../../services/api";

const LearningModule = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get("id"); // get topic ID from query param

  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    getContentById(id)
      .then((res) => setTopic(res.data))
      .catch((err) => {
        console.error(err);
        setTopic(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!topic) return <p>No content found.</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
      <p className="text-gray-700 mb-6">{topic.description}</p>

      {topic.materials.map((m, i) => (
        <div key={i} className="mb-6">
          {m.type === "video" && (
            <iframe
              src={m.url.replace("watch?v=", "embed/")}
              title={topic.title + i}
              width="800"
              height="450"
              allowFullScreen
              className="rounded-lg shadow"
            />
          )}
          {m.type === "article" && (
            <div className="mt-4 p-4 bg-gray-100 rounded">{m.text}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LearningModule;
