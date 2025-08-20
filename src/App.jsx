import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import GenreDropdown from './components/GenreDropdown';
import MovieGrid from './components/MovieGrid';
import Pagination from './components/Pagination';

const API_KEY = '${YOUR_TMDB_API_KEY}';
const BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [query, setQuery] = useState('');
  const [genreId, setGenreId] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [genreMap, setGenreMap] = useState({});

  useEffect(() => {
    fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setGenres(data.genres || []))
      .catch((err) => console.error('Failed to fetch genres:', err));
  }, []);

  // Inside useEffect after fetching genres
useEffect(() => {
  fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      setGenres(data.genres || []);
      const map = {};
      data.genres.forEach(g => map[g.id] = g.name);
      setGenreMap(map);
    });
}, []);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError('');
      try {
        const url = query
          ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
          : `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc&page=${page}${genreId ? `&with_genres=${genreId}` : ''}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();

        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (err) {
        console.error(err);
        setError(err.message.includes('401') ? 'Check your TMDB API key.' : err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [query, genreId, page]);

  return (
    <div className="mx-auto px-4 min-h-screen bg-gray-900 text-gray-200">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-8 text-purple-200">
        Movie Discover
      </h1>
      <div className="mb-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        <SearchBar setQuery={setQuery} setGenreId={setGenreId} setPage={setPage} />
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center p-12">
          <div className="loading-spinner"></div>
          <p className="mt-4 text-xl text-gray-400">Loading movies...</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center text-red-500 p-12">
          <p className="text-xl font-medium mb-2">Oops! Something went wrong.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && <MovieGrid movies={movies} genreMap={genreMap} />}

      {!loading && !error && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      )}
    </div>
  );
}

export default App;
