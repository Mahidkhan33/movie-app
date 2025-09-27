import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : '/no-poster.png';

  return (
    <div className="movie-card bg-gray-500 text-white p-4 rounded-md shadow-sm text-center flex flex-col items-center hover:shadow-md transition-shadow duration-200">
      <Link to={`/movie/${movie.id}`} className="flex flex-col items-center text-center">
        <img
          src={poster}
          alt={movie.title}
          className="rounded-md mb-2"
          style={{ width: 180, height: 270, objectFit: 'cover' }}
        />
        <h4 className="mt-2 font-semibold text-lg">{movie.title}</h4>
        <p className="text-sm text-white">⭐ {movie.vote_average?.toFixed(1)}</p>
        <p className="text-sm text-white">{new Date(movie.release_date).getFullYear()}</p>
      </Link>
    </div>
  );
}
