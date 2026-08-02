// Filter.jsx
// Controlled filter bar: title text search + minimum rating threshold.
// State lives in the parent (App) — this component is "dumb", it just
// forwards input events up via the onTitleChange / onRatingChange props.
// This keeps a single source of truth for filter state (lifting state up).

import "./App.css";

function Filter({ titleQuery, minRating, onTitleChange, onRatingChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__field">
        <label htmlFor="title-filter">Search by title</label>
        <input
          id="title-filter"
          type="text"
          placeholder="e.g. Nightfall"
          value={titleQuery}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>

      <div className="filter-bar__field">
        <label htmlFor="rating-filter">
          Minimum rating: <strong>{Number(minRating).toFixed(1)}</strong>
        </label>
        <input
          id="rating-filter"
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={minRating}
          onChange={(e) => onRatingChange(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default Filter;
