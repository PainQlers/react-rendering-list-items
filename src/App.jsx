import "./App.css";
import movies from "./data/movies.jsx"

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        <p className="title">Movie List Section</p>
        <ul>{
            movies.map ((movie) => {
              return <div className = "container" key = {movie.title}>
                <img src={movie.image} alt="" className = "img" />
                <div className = "info">
                  <p>Title: {movie.title}</p>
                  <p>Year: {movie.year}</p>
                  <p>Runtime: {movie.runtime}</p>
                  <div className = "genres">Genres: {
                    movie.genres.map ((genres,index) => (
                      <div className = "genres-list" key = {index}>{genres}</div>
                    ))
                    }
                  </div>
                  <p>IMDB Rating: {movie.imdbRating}</p>
                  <p>IMDB Votes: {movie.imdbVotes}</p>
                </div>
              </div>
            })
          }
        </ul>
      </section>
    </div>
  );
}

export default App;
