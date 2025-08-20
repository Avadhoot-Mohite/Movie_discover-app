import React, { useState } from 'react';

export default function GenreDropdown({ genres, setGenreId, setQuery, setPage }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (id, name) => {
    setGenreId(id);
    setQuery('');
    setPage(1);
    setOpen(false);
  };

  return (
    <div className="relative w-full md:w-auto">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center p-4 rounded-full bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 transition-all duration-300 w-full md:w-auto"
      >
        <span>{genres.find((g) => g.id === genres.selected)?.name || 'All Genres'}</span>
        <svg className="w-4 h-4 text-purple-300 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute mt-2 w-full max-h-60 overflow-y-auto rounded-xl bg-gray-800 border border-gray-700 shadow-lg z-10">
          <div
            className="p-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
            onClick={() => handleSelect('', 'All Genres')}
          >
            All Genres
          </div>
          {genres.map((g) => (
            <div
              key={g.id}
              className="p-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
              onClick={() => handleSelect(g.id, g.name)}
            >
              {g.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
