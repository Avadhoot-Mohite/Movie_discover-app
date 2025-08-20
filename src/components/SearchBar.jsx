import React, { useState } from 'react';

export default function SearchBar({ setQuery, setGenreId, setPage }) {
  const [localQuery, setLocalQuery] = useState('');

  const handleInput = (e) => {
    setLocalQuery(e.target.value);
    setGenreId('');
    setPage(1);
    debounceSearch(e.target.value);
  };

  let timeout;
  const debounceSearch = (val) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => setQuery(val), 500);
  };

  return (
    <input
      type="text"
      value={localQuery}
      onChange={handleInput}
      placeholder="Search for a movie..."
      className="w-full p-4 rounded-full bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
    />
  );
}
