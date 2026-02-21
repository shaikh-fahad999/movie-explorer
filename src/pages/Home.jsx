import { useEffect, useRef, useState } from "react";
import MovieList from "../components/MovieList";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const FetchMovies = async (query) => {
    setLoading(true);
    const res = await fetch(
      `http://www.omdbapi.com/?apikey=a86cbb38&s=${query}`
    );
    const data = await res.json();
    console.log(data);
    setMovies(data.Search || []);
    setLoading(false);
    // setMovies(data);
  };

  useEffect(() => {
    FetchMovies("Avengers");
  }, []);

  //   Function to handle the search query
  const handleSearch = (e) => {
    e.preventDefault();
    const query = inputRef.current.value.trim();
    if (query) FetchMovies(query);
  };

  return (
    <div>
      <div className="home">
        <form onSubmit={handleSearch}>
          <input
            className="searchInput"
            placeholder="Search for a movie..."
            ref={inputRef}
          />
          <button type="submit">Search 🔎</button>
        </form>

        {/* iska matlab agar mera loading variable true hai to usko message show karo or agar uski value false hojati hai toh compoenet show kardo */}
        {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
      </div>
    </div>
  );
}
