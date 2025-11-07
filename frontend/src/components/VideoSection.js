import React from 'react';

const VideoSection = ({ section }) => {
  return (
    <div className="video-section">
      <h2>{section.category}</h2>
      <div className="video-grid">
        {section.videos.map((video, idx) => {
          const embedUrl = video.url.replace("watch?v=", "embed/");
          return (
            <div key={idx} className="video-card">
              <h4>{video.title}</h4>
              <iframe
                width="100%"
                height="200"
                src={embedUrl}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VideoSection;
