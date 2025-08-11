import React, { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

const Search: React.FC<{ onSearch: (query: string) => void }> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border rounded p-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow p-2 focus:outline-none"
        placeholder="Search..."
        aria-label="Search"
      />
      <button onClick={handleSearch} className="p-2">
        <AiOutlineSearch size={20} />
      </button>
    </div>
  );
};

export default Search;