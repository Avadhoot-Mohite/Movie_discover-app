import React from 'react';

export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="flex justify-center items-center mt-10 gap-4">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="pagination-btn px-6 py-3 rounded-full font-bold transition-colors duration-200 bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-700 disabled:opacity-40"
      >
        Previous
      </button>
      <span className="text-xl font-semibold">
        Page {page} of {totalPages}
      </span>
      <button
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages}
        className="pagination-btn px-6 py-3 rounded-full font-bold transition-colors duration-200 bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-700 disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}
