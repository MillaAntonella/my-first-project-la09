"use client";

import { Movie } from "../interface/galleryInterface";
import MovieCard from "./cards";

interface MovieListProps {
  movies: Movie[];
  onSelect?: (movie: Movie) => void;
}

const MovieList = ({ movies, onSelect }: MovieListProps) => {
  if (!movies || movies.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-8">
        No se encontraron películas.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {movies.map((movie, idx) => (
        <MovieCard
          key={movie.imdbID || `${movie.Title}-${movie.Year}-${idx}`}
          movie={movie}
          onClick={() => onSelect?.(movie)}
        />
      ))}
    </div>
  );
};

export default MovieList;
