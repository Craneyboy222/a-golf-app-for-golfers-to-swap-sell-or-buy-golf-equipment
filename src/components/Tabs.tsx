import React, { useState } from 'react';
import classNames from 'classnames';

type TabProps = {
  labels: string[];
  children: React.ReactNode[];
};

const Tabs: React.FC<TabProps> = ({ labels, children }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {labels.map((label, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={classNames(
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm',
                {
                  'border-indigo-500 text-indigo-600': activeIndex === index,
                  'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': activeIndex !== index
                }
              )}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {children[activeIndex]}
      </div>
    </div>
  );
};

export default Tabs;