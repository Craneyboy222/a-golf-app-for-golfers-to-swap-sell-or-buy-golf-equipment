import React from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  rating: number;
  total: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ rating, total, onRate }) => {
  return (
    <div className="flex space-x-1">
      {[...Array(total)].map((_, index) => (
        <FaStar
          key={index}
          size={20}
          className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
          onClick={() => onRate(index + 1)}
          role="button"
          aria-label={`Rate ${index + 1} star${index + 1 > 1 ? 's' : ''}`}
        />
      ))}
    </div>
  );
};

export default Rating;