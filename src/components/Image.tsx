import React from 'react';
import { FaSpinner } from 'react-icons/fa';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  return (
    <div className={`relative ${className}`} aria-busy={loading} aria-live="polite">
      {loading && <FaSpinner className="animate-spin" aria-hidden="true" />}
      {error && <div role="alert">Image failed to load</div>}
      <img
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-auto ${loading || error ? 'hidden' : ''}`}
      />
    </div>
  );
};

export default Image;