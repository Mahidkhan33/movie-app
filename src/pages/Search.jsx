import React, { useState } from 'react';
import { useSearchMovies } from '../hooks/useTMDB';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';

export default function Search() {
  const [q, setQ] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false); 

  const { data, isLoading, isError, error } = useSearchMovies(searchTerm);

  const handleChange = async (e) => {
    const value = e.target.value;
    setQ(value);

    if (isSearching) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    if (value.length > 2) {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${
          import.meta.env.VITE_TMDB_API_KEY
        }&query=${value}`
      );
      const result = await res.json();
      setSuggestions(result.results?.slice(0, 5) || []);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = () => {
    if (q.trim() !== '') {
      setSearchTerm(q);
      setSuggestions([]); 
      setIsSearching(true); 
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (title) => {
    setQ(title);
    setSearchTerm(title);
    setSuggestions([]); 
    setIsSearching(true); 
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold  mb-4">Search</h1>
      <div className="relative">
        <input
          value={q}
          onChange={handleChange}
          onKeyDown={handleKeyPress}
          placeholder="Search movies..."
          className="w-full p-2 rounded-md border"
        />
        <button
          onClick={handleSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white px-4 py-1 rounded-md"
        >
          Search
        </button>

        {suggestions.length > 0 && !isSearching && (
          <ul className="absolute z-10 bg-white border rounded-md w-full shadow-md mt-1 max-h-48 overflow-y-auto">
            {suggestions.map((s) => (
              <li
                key={s.id}
                onClick={() => handleSuggestionClick(s.title)}
                className="p-2 hover:bg-gray-100 cursor-pointer"
              >
                {s.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {isLoading && <Loading />}
      {isError && <div className="mt-4">Error: {error?.message || 'Something went wrong'}</div>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
        {data?.results?.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>

      {searchTerm && data?.results?.length === 0 && (
        <div className="mt-4">No results found.</div>
      )}
    </div>
  );
}
