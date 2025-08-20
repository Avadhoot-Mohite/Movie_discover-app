import React from 'react';
import MovieCard from './MovieCard';

export default function MovieGrid({ movies, genreMap }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
    {movies.map(movie =>
        movie.poster_path ? (
        <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
        ) : null
    )}
    </div>
  );
}

