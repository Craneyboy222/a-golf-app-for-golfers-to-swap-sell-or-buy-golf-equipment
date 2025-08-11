import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className }) => {
  return (
    <div className={`video-container ${className}`} role="region" aria-label="Video player">
      <video src={src} controls={controls} className="w-full h-auto">
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default Video;