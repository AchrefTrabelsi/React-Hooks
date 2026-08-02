// MovieList.jsx
// Renders the grid of MovieCard components, or an empty state when a filter
// matches nothing. Receives the already-filtered `movies` array as a prop.

import MovieCard from "./MovieCard";
import "./App.css";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="movie-list__empty">
        <p>No movies match your filters. Try widening the search.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
