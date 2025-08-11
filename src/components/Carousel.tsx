import React from 'react';
import { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <img src={images[current]} alt="Carousel Slide" className="w-full h-auto" />
      <button
        onClick={prevImage}
        className="absolute left-2 top-1/2 transform -translate-y-1/2"
        aria-label="Previous Image"
      >
        &#10094;
      </button>
      <button
        onClick={nextImage}
        className="absolute right-2 top-1/2 transform -translate-y-1/2"
        aria-label="Next Image"
      >
        &#10095;
      </button>
    </div>
  );
};

export default Carousel;