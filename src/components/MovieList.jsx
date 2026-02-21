import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  return (
    <div>
      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard key={(movie.imdbID)} movie={movie} />
        ))}
      </div>
    </div>
  );
}
