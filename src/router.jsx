import React, { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import axiosClient from './api/axiosClient';
import Loading from './components/Loading';

const Home = lazy(() => import('./pages/Home'));
const Search = lazy(() => import('./pages/Search'));
const MovieDetails = lazy(() => import('./pages/MovieDetails'));

export async function movieLoader({ params, request }) {
  try {
    const res = await axiosClient.get(`/movie/${params.id}`);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <React.Suspense fallback={<Loading />}>
        <Home />
      </React.Suspense>
    ),
  },
  {
    path: '/search',
    element: (
      <React.Suspense fallback={<Loading />}>
        <Search />
      </React.Suspense>
    ),
  },
  {
    path: '/movie/:id',
    loader: movieLoader,
    element: (
      <React.Suspense fallback={<Loading />}>
        <MovieDetails />
      </React.Suspense>
    ),
  },
]);
