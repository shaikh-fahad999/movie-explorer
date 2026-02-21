import noImage from "../assets/no-image.png";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : noImage;

  return (
    <div>
      <div className="movie-card">
        <img alt={movie.Title} src={poster} />
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <Link to={`/movie/${movie.imdbID}`}>Detail</Link>
      </div>
    </div>
  );
}
