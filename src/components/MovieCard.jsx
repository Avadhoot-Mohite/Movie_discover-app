import React from 'react';


export default function MovieCard({ movie, genreMap }) {
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

  return (
    <div className="movie-card bg-gray-800 border border-gray-700 rounded-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <img
        src={movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : 'https://placehold.co/500x750/1a1a2e/d1d1f0?text=No+Image'}
        alt={movie.title}
        className="movie-poster w-full h-auto object-cover"
        loading="lazy"
        onError={e => { e.target.src = 'https://placehold.co/500x750/1a1a2e/d1d1f0?text=No+Image'; }}
      />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="movie-title text-xl font-semibold mb-1">{movie.title}</h3>
        <p className="movie-release text-gray-400 text-sm mb-2">Release: {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</p>
        <div className="mb-2">
          <span className="rating-badge inline-block px-3 py-1 bg-green-500 text-white rounded-full text-sm font-bold">
            {movie.vote_average?.toFixed(1) ?? 'N/A'} / 10 ({movie.vote_count ?? 0} votes)
          </span>
        </div>
        <p className="text-gray-300 text-sm mb-2">Popularity: {movie.popularity?.toFixed(1)}</p>
        <p className="text-gray-300 text-sm mb-2">
          Genres: {movie.genre_ids?.map(id => genreMap[id]).filter(Boolean).join(', ') || 'N/A'}
        </p>
        <p className="overview text-gray-400 text-sm mt-auto">
          {movie.overview.length > 150 ? `${movie.overview.substring(0, 150)}...` : movie.overview}
        </p>
      </div>
    </div>
  );
}
