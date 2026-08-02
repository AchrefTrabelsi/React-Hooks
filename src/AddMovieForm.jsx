// AddMovieForm.jsx
// A small controlled form with its own local useState for the draft movie.
// On submit, it calls the onAddMovie callback passed down from App, then
// resets its own fields. Keeping this state local (instead of in App)
// demonstrates that not all state needs to be lifted — only shared state does.

import { useState } from "react";
import "./App.css";

const emptyDraft = { title: "", description: "", posterURL: "", rating: 3 };

function AddMovieForm({ onAddMovie }) {
  const [draft, setDraft] = useState(emptyDraft);
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (field) => (e) => {
    const value = field === "rating" ? Number(e.target.value) : e.target.value;
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;

    onAddMovie({
      ...draft,
      posterURL:
        draft.posterURL.trim() ||
        `https://picsum.photos/seed/${encodeURIComponent(draft.title)}/300/450`,
    });

    setDraft(emptyDraft);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button className="btn btn--primary" onClick={() => setIsOpen(true)}>
        + Add a movie
      </button>
    );
  }

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <div className="add-movie-form__field">
        <label htmlFor="new-title">Title</label>
        <input
          id="new-title"
          type="text"
          required
          value={draft.title}
          onChange={handleChange("title")}
        />
      </div>

      <div className="add-movie-form__field">
        <label htmlFor="new-description">Description</label>
        <textarea
          id="new-description"
          rows="2"
          value={draft.description}
          onChange={handleChange("description")}
        />
      </div>

      <div className="add-movie-form__field">
        <label htmlFor="new-poster">Poster URL (optional)</label>
        <input
          id="new-poster"
          type="text"
          placeholder="https://..."
          value={draft.posterURL}
          onChange={handleChange("posterURL")}
        />
      </div>

      <div className="add-movie-form__field">
        <label htmlFor="new-rating">
          Rating: <strong>{Number(draft.rating).toFixed(1)}</strong>
        </label>
        <input
          id="new-rating"
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={draft.rating}
          onChange={handleChange("rating")}
        />
      </div>

      <div className="add-movie-form__actions">
        <button type="submit" className="btn btn--primary">
          Save movie
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setDraft(emptyDraft);
            setIsOpen(false);
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddMovieForm;
