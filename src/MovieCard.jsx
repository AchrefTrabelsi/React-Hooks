// MovieCard.jsx
// Presentational component: renders a single movie's poster, title, description and rating.
// Pure display — no hooks needed here, it just receives a `movie` prop.

import "./App.css";

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const stars = [];

  for (let i = 0; i < 5; i++) {
    if (i < full) stars.push("★");
    else if (i === full && half) stars.push("✬");
    else stars.push("☆");
  }

  return <span className="movie-card__stars">{stars.join(" ")}</span>;
}

function MovieCard({ movie }) {
  const { title, description, posterURL, rating } = movie;

  return (
    <article className="movie-card">
      <div className="movie-card__perforations movie-card__perforations--top" />
      <div className="movie-card__poster-wrap">
        <img
          className="movie-card__poster"
          src={posterURL}
          alt={`Poster for ${title}`}
          loading="lazy"
        />
        <span className="movie-card__rating-badge">{rating.toFixed(1)}</span>
      </div>

      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__description">{description}</p>
        <Stars rating={rating} />
      </div>
      <div className="movie-card__perforations movie-card__perforations--bottom" />
    </article>
  );
}

export default MovieCard;
