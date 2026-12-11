
import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";

export default function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(false);
  }, []);

  return {
    movies,
    setMovies,
    loading,
    error,
    setError,
  };
}
