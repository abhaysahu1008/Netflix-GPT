import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movieResult, heading }) => {
  if (!movieResult || movieResult.length === 0) return null;

  return (
    <section className="px-6 py-6 space-y-4">
      <h1 className="text-2xl font-semibold text-white">{heading}</h1>

      <div
        className="
        flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth
        snap-x snap-mandatory
        pb-2
      "
      >
        {movieResult.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
