import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovies(params) {
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=a86cbb38&i=${id}`
      );
      const data = await res.json();
      console.log(data);
      setMovie(data);
    }
    getMovies();
  }, [id]);
  if (!movie) {
    return <h2>Loading...</h2>;
  }
  return (
    <div>
      <div className="movie-detail">
        <h2>{movie.Title}</h2>
        <img alt={movie.Title} src={movie.Poster} />
        <p>
          <strong>Genre:</strong> {movie.Genre}
        </p>
        <p>
          <strong>Released:</strong> {movie.Released}
        </p>
        <p>
          <strong>Plot:</strong> {movie.Plot}
        </p>
      </div>
    </div>
  );
}
