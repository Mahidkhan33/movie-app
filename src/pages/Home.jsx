import React, { useState } from "react";
import {
  usePopularMoviesInfinite,
  useSearchMovies,
  useGenres,
} from "../hooks/useTMDB";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const [filters, setFilters] = useState({ genreId: "", year: "", rating: "" });
  const [appliedFilters, setAppliedFilters] = useState({
    genreId: "",
    year: "",
    rating: "",
  });

  const { data: genreData } = useGenres();
  const genres = genreData?.genres || [];

  const {
    data,
    isLoading: isPopularLoading,
    isError: isPopularError,
    error: popularError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePopularMoviesInfinite();

  const { data: suggestionData } = useSearchMovies(inputValue, 1);

  const {
    data: searchData,
    isLoading: isSearchLoading,
    isError: isSearchError,
  } = useSearchMovies(query, 1);

  const isSearchMode = query.length > 0;
  let movies = isSearchMode
    ? searchData?.results ?? []
    : data?.pages?.flatMap((p) => p.results) ?? [];

  const isLoading = isSearchMode ? isSearchLoading : isPopularLoading;
  const isError = isSearchMode ? isSearchError : isPopularError;
  const error = popularError;

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  const handleClear = () => {
    setInputValue("");
    setQuery("");
    setFilters({ genreId: "", year: "", rating: "" });
    setAppliedFilters({ genreId: "", year: "", rating: "" });
    setIsSearching(false);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    if (isSearching) setIsSearching(false);
  };

  const handleSearch = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed !== "") {
      setQuery(trimmed);
      setInputValue("");
      setIsSearching(true);
    }
  };

  const handleSuggestionClick = (title) => {
    setQuery(title);
    setInputValue("");
    setIsSearching(true);
  };

  const showSuggestions =
    !isSearching && inputValue.length >= 2 && suggestionData?.results?.length > 0;

  if (appliedFilters.genreId) {
    movies = movies.filter((m) =>
      m.genre_ids?.includes(Number(appliedFilters.genreId))
    );
  }
  if (appliedFilters.year) {
    movies = movies.filter(
      (m) => m.release_date?.startsWith(appliedFilters.year)
    );
  }
  if (appliedFilters.rating) {
    movies = movies.filter(
      (m) => m.vote_average >= Number(appliedFilters.rating)
    );
  }

  if (isLoading) return <Loading />;
  if (isError)
    return (
      <div className="p-6">
        Error: {error?.status_message || error?.message}
      </div>
    );

  return (
    <div className="p-6 bg-gray-300">
      <h1 className="text-2xl font-bold mb-4">Popular Movies</h1>

      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row gap-3 mb-6"
      >
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={inputValue}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md shadow-sm"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-gray-700 text-white px-4 py-2 rounded-md"
          >
            Search
          </button>

          {showSuggestions && (
            <div className="absolute z-10 bg-gray-700 text-white w-full shadow-lg rounded-md mt-1 max-h-64 overflow-y-auto">
              {suggestionData.results.slice(0, 5).map((movie) => (
                <div
                  key={movie.id}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSuggestionClick(movie.title)}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-900"
                >
                  {movie.title}{" "}
                  {movie.release_date
                    ? `(${new Date(movie.release_date).getFullYear()})`
                    : ""}
                </div>
              ))}
            </div>
          )}
        </div>

        <select
          value={filters.genreId}
          onChange={(e) =>
            setFilters((f) => ({ ...f, genreId: e.target.value }))
          }
          className="p-3 border rounded-md"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Year"
          value={filters.year}
          onChange={(e) =>
            setFilters((f) => ({ ...f, year: e.target.value }))
          }
          className="p-3 border rounded-md w-28"
        />

        <input
          type="number"
          step="0.1"
          min="0"
          max="10"
          placeholder="Min Rating"
          value={filters.rating}
          onChange={(e) =>
            setFilters((f) => ({ ...f, rating: e.target.value }))
          }
          className="p-3 border rounded-md w-32"
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleApplyFilters}
            className="px-4 py-2 bg-gray-700 text-white rounded-md"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-2 bg-gray-500 text-white rounded-md"
          >
            Clear
          </button>
        </div>
      </form>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 text-lg mt-10">
          No results found.
        </div>
      )}

      {!isSearchMode && (
        <div className="mt-6 text-center">
          {hasNextPage ? (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-4 py-2 bg-gray-700 text-white rounded-md"
            >
              {isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          ) : (
            <div className="text-sm text-gray-600">No more pages</div>
          )}
        </div>
      )}
    </div>
  );
}
