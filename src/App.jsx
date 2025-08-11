import "./App.css";
import movies from "./data/movies"; 

function App() {
  return (
    <div className="app-bg">
      <h1 className="section-title">Movie List Section</h1>
      <div className="movie-list">
        {movies.map((movie, index) => (
          <div key={index} className="movie-card">
            <img src={movie.image || movie.poster} alt={movie.title} className="movie-poster" />
            <div className="movie-details">
              <div className="movie-title">{movie.title}</div>
              <div className="movie-year">Year: {movie.year}</div>
              <div className="movie-runtime">
                Runtime: {movie.runtime ? `${movie.runtime} min Mins` : "N/A"}
                {!movie.runtime && <span className="dot" />}
              </div>
              <div className="movie-genres-row-horizontal">
                <span className="genres-label">Genres:</span>
                {movie.genres.map((genre, i) => (
                  <span key={i} className={`genre-badge genre-${genre.toLowerCase()}`}>{genre}</span>
                ))}
              </div>
              <div className="movie-rating">IMDB Ratings: {movie.imdbRating || "N/A"}</div>
              <div className="movie-votes">IMDB Votes: {movie.imdbVotes || "N/A"}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
