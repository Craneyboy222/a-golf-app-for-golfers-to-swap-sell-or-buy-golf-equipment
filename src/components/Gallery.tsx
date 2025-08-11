import React from 'react';

interface GalleryProps {
  images: string[];
  onImageSelect: (index: number) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onImageSelect }) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Gallery Image ${index + 1}`}
          className="cursor-pointer"
          onClick={() => onImageSelect(index)}
          aria-label={`Select Image ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default Gallery;