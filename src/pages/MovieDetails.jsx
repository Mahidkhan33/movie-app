import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { useMovieDetails } from '../hooks/useTMDB';
import Loading from '../components/Loading';
import { Helmet } from 'react-helmet';

export default function MovieDetails() {
  const loaderData = useLoaderData?.();
  const { id } = useParams();

  const { data, isLoading, isError, error } = useMovieDetails(id, {
    initialData: loaderData || undefined,
  });

  const movie = data;

  if (isLoading && !movie) return <Loading />;
  if (isError) return <div className="p-6">Error: {error?.status_message || error?.message}</div>;

  return (
    <div className="p-6 bg-gray-300 text-black">
      <Helmet>
        <title>{movie?.title ? `${movie.title} Movie App` : 'Movie'}</title>
        <meta name="description" content={movie?.overview || 'Movie details'} />
      </Helmet>

      <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>

      {movie.tagline && (
        <p className="italic mb-4">"{movie.tagline}"</p>
      )}

      <div className="flex gap-6 flex-col md:flex-row">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-md max-w-xs"
          />
        )}

        <div>
          <p className="mb-4">{movie.overview}</p>
          <p className="text-sm mb-1">Release: {movie.release_date}</p>
          <p className="text-sm mb-1">Runtime: {movie.runtime} mins</p>
          <p className="text-sm mb-3">Rating: {movie.vote_average?.toFixed(1)}</p>

          {movie.genres && movie.genres.length > 0 && (
            <p className="text-sm">
            Genres: {movie.genres.map((g) => g.name).join(', ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
