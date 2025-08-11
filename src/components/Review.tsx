import React from 'react';

interface ReviewProps {
  rating: number;
  comment: string;
  reviewerName: string;
}

const Review: React.FC<ReviewProps> = ({ rating, comment, reviewerName }) => {
  return (
    <div className="border rounded-lg p-4 mb-4">
      <div className="flex items-center mb-2">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            xmlns="http://www.w3.org/2000/svg"
            fill={index < rating ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            className={`h-5 w-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l2.011 6.186a1 1 0 00.95.69h6.462c.969 0 1.371 1.24.588 1.81l-5.236 3.79a1 1 0 00-.364 1.118l2.011 6.186c.3.921-.755 1.688-1.54 1.118l-5.236-3.79a1 1 0 00-1.175 0l-5.236 3.79c-.784.57-1.838-.197-1.54-1.118l2.011-6.186a1 1 0 00-.364-1.118l-5.236-3.79c-.784-.57-.38-1.81.588-1.81h6.462a1 1 0 00.95-.69l2.011-6.186z" />
          </svg>
        ))}
        <span className="ml-2 text-sm text-gray-600">{reviewerName}</span>
      </div>
      <p className="text-sm text-gray-700">{comment}</p>
    </div>
  );
};

export default Review;
