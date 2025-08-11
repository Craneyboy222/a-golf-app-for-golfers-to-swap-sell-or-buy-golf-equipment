import React from 'react';

interface SortProps {
  options: string[];
  onSort: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  const [selectedOption, setSelectedOption] = React.useState('');

  const handleSort = () => {
    onSort(selectedOption);
  };

  return (
    <div className="flex items-center space-x-2">
      <select
        value={selectedOption}
        onChange={(e) => setSelectedOption(e.target.value)}
        aria-label="Sort"
      >
        <option value="">Sort By</option>
        {options.map((option, index) => (
          <option key={index} value={option}>{option}</option>
        ))}
      </select>
      <button onClick={handleSort} className="btn btn-secondary">Sort</button>
    </div>
  );
};

export default Sort;