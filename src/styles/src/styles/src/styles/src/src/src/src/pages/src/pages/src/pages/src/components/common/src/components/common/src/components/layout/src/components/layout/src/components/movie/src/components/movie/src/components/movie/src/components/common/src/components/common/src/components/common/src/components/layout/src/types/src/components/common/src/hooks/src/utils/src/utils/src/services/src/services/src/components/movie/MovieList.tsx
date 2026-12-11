
import type { Movie } from "../../types/movie";
import MovieGrid from "./MovieGrid";
import Loading from "../common/Loading";
import ErrorMessage from "../common/ErrorMessage";
import EmptyState from "../common/EmptyState";

interface MovieListProps {
  movies: Movie[];
  loading?: boolean;
  error?: string | null;
}

export default function MovieList({
  movies,
  loading = false,
  error = null,
}: MovieListProps) {
  if (loading) return <Loading message="Loading movies..." />;

  if (error) return <ErrorMessage message={error} />;

  if (movies.length === 0) {
    return (
      <EmptyState
        title="No movies found"
        message="Add movie data to see it here."
      />
    );
  }

  return <MovieGrid movies={movies} />;
}
