import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetcher } from "../api/axiosClient";

export function usePopularMoviesInfinite() {
  return useInfiniteQuery({
    queryKey: ["popular-movies"],
    queryFn: async ({ pageParam = 1, signal }) => {
      try {
        const data = await fetcher("/movie/popular", {
          params: { page: pageParam },
          signal,
        });
        return data;
      } catch (error) {
        console.error(" Failed to fetch popular movies:", error.message);
        throw error;
      }
    },
    getNextPageParam: (lastPage) => {
      if (
        lastPage?.page &&
        lastPage?.total_pages &&
        lastPage.page < lastPage.total_pages
      ) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 1000 * 60 * 2,
    cacheTime: 1000 * 60 * 10, 
    enabled: true, 
  });
}

export function useMovieDetails(movieId, options = {}) {
  return useQuery({
    queryKey: ["movie", movieId],
    queryFn: async ({ signal }) => {
      if (!movieId) throw new Error("movieId is required");
      try {
        const data = await fetcher(`/movie/${movieId}`, { signal });
        return data;
      } catch (error) {
        console.error(`Failed to fetch movie ${movieId}:`, error.message);
        throw error;
      }
    },
    enabled: !!movieId, 
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

export function useSearchMovies(query, page = 1) {
  return useQuery({
    queryKey: ["search-movies", query, page],
    queryFn: async ({ signal }) => {
      try {
        const data = await fetcher("/search/movie", {
          params: { query, page },
          signal,
        });
        return data;
      } catch (error) {
        console.error("Failed to search movies:", error.message);
        throw error;
      }
    },
    enabled: !!query && query.length > 0,
    keepPreviousData: true,
    staleTime: 1000 * 30,
  });
}

export function useGenres() {
  return useQuery({
    queryKey: ["genres"],
    queryFn: async ({ signal }) => {
      try {
        const data = await fetcher("/genre/movie/list", {
          params: { language: "en-US" },
          signal,
        });
        return data.genres || [];
      } catch (error) {
        console.error("Failed to fetch genres:", error.message);
        throw error;
      }
    },
    staleTime: 1000 * 60 * 60, 
    cacheTime: 1000 * 60 * 60 * 6, 
  });
}
