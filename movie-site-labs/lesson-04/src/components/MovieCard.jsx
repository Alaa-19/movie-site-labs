import "./MovieCard.css";
import { useState } from "react";

function MovieCard({ title, year, genre, rating, poster, available, duration ,myRating, onRate}) {

  const [liked, setLiked] = useState(false);

  let stars = [1, 2, 3, 4, 5];

  function handleLike() {
    setLiked(!liked);
    console.log('liked:', liked);
  }
  return (
    <article className="movie-card">
      <div className="movie-card__poster">
        <img src={poster} alt={title} />
        {available && <span className="movie-card__badge">זמין לצפייה</span>}
        <button className="movie-card__like" onClick={handleLike}>
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>

        <div className="movie-card__footer">
          <span className="movie-card__genre">{genre}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
        <div>
          <span className="movie-card__reviewsRating">הדירוג שלי: </span>

          {stars.map(star => (
            <button
              key={star}
              className="movie-card__star"
              onClick={() => onRate(star)}>
              {star <= myRating ? "★" : "☆"}
            </button>
          ))}

        </div>
      </div>
    </article>
  );
}

export default MovieCard;
