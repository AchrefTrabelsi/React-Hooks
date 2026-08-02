# The Reel Shelf — React Hooks Checkpoint

A small movie-catalog app built with function components and hooks.

## Structure

```
mockMovies.js      seed data (title, description, posterURL, rating)
MovieCard.jsx       displays one movie
MovieList.jsx       maps the (filtered) movies to MovieCard
Filter.jsx          controlled title + minimum-rating filter inputs
AddMovieForm.jsx     controlled form to add a new movie
App.jsx             owns the shared state, wires everything together
App.css             styling
main.jsx            Vite entry point (rename to index.js for CRA)
```

## Hooks used

- `useState` — movie list, filter values (title/rating), and the add-movie
  form's own draft fields.
- `useMemo` in `App.jsx` — recomputes the filtered list only when `movies`,
  `titleQuery`, or `minRating` actually change.

State for the filters and the movie list is **lifted up** to `App`, since
both `Filter` and `MovieList` need to read/write it. The add-movie form
keeps its draft values as **local** state, since nothing else needs them
until submit.

## Run it

**With Vite:**
```bash
npm create vite@latest reel-shelf -- --template react
# copy these files into reel-shelf/src, overwriting App.jsx/App.css/main.jsx
cd reel-shelf
npm install
npm run dev
```

**With Create React App:**
```bash
npx create-react-app reel-shelf
# copy these files into reel-shelf/src, rename main.jsx to index.js
cd reel-shelf
npm start
```
