function MovieCard({ title, year, rating, available, popular,genre,duration }) {
  return (
    <article className="movie-card">
      <h2>{title}</h2>
      <p>שנת יציאה: {year}</p>
      <p>דירוג: {rating}</p>
      {available &&<p>זמין לצפייה</p>}
      {popular &&<p>בחירת הצוות</p>}
      <p>ז׳אנר: {genre}</p>
      {typeof duration ==="number"&&<p>משך הסרט : {duration} min</p>}
    </article>
  );
}

export default MovieCard;