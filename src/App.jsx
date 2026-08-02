// App.jsx
// Root component. Owns the shared state:
//   - movies: the full list (useState), updated by AddMovieForm
//   - titleQuery / minRating: filter state (useState), updated by Filter
// The filtered list is derived with useMemo so we don't recompute it on
// every render unless movies or the filter values actually change.

import { useState, useMemo } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovieForm from "./AddMovieForm";
import mockMovies from "./mockMovies";
import "./App.css";

let nextId = mockMovies.length + 1;

function App() {
  const [movies, setMovies] = useState(mockMovies);
  const [titleQuery, setTitleQuery] = useState("");
  const [minRating, setMinRating] = useState(0);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(titleQuery.toLowerCase());
      const matchesRating = movie.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleQuery, minRating]);

  const handleAddMovie = (newMovie) => {
    setMovies((prev) => [...prev, { ...newMovie, id: nextId++ }]);
  };

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__eyebrow">Now Screening</p>
        <h1 className="app__title">The Reel Shelf</h1>
        <p className="app__subtitle">
          {movies.length} title{movies.length !== 1 ? "s" : ""} in your
          collection — {filteredMovies.length} showing
        </p>
      </header>

      <section className="app__controls">
        <Filter
          titleQuery={titleQuery}
          minRating={minRating}
          onTitleChange={setTitleQuery}
          onRatingChange={setMinRating}
        />
        <AddMovieForm onAddMovie={handleAddMovie} />
      </section>

      <main>
        <MovieList movies={filteredMovies} />
      </main>
    </div>
  );
}

export default App;
