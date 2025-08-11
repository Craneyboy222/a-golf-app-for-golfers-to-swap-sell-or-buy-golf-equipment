import React from 'react';

interface FilterProps {
  categories: string[];
  conditions: string[];
  onFilter: (category: string, condition: string) => void;
}

const Filter: React.FC<FilterProps> = ({ categories, conditions, onFilter }) => {
  const [selectedCategory, setSelectedCategory] = React.useState('');
  const [selectedCondition, setSelectedCondition] = React.useState('');

  const handleFilter = () => {
    onFilter(selectedCategory, selectedCondition);
  };

  return (
    <div className="flex space-x-4">
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        aria-label="Filter by Category"
      >
        <option value="">All Categories</option>
        {categories.map((category, index) => (
          <option key={index} value={category}>{category}</option>
        ))}
      </select>
      <select
        value={selectedCondition}
        onChange={(e) => setSelectedCondition(e.target.value)}
        aria-label="Filter by Condition"
      >
        <option value="">All Conditions</option>
        {conditions.map((condition, index) => (
          <option key={index} value={condition}>{condition}</option>
        ))}
      </select>
      <button onClick={handleFilter} className="btn btn-secondary">Apply</button>
    </div>
  );
};

export default Filter;