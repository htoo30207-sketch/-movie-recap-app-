import { useState } from "react";
import { Link } from "react-router-dom";
import movies from "../data/movies";
import MovieGrid from "../components/movie/MovieGrid";
import MovieSearch from "../components/movie/MovieSearch";

export default function Movies() {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) => {
    const keyword = search.toLowerCase();

    return (
      movie.title.toLowerCase().includes(keyword) ||
      movie.description.toLowerCase().includes(keyword) ||
      movie.genre.toLowerCase().includes(keyword)
    );
  });

  return (
    <main className="page">
      <Link to="/">← Home</Link>

      <h1 style={{ marginTop: 24 }}>All Movies</h1>

      <p className="muted">
        Browse and search your movies.
      </p>

      <MovieSearch value={search} onChange={setSearch} />

      <MovieGrid movies={filteredMovies} />
    </main>
  );
}

    
