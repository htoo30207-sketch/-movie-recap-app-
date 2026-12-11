
import { apiRequest } from "./api";
import type { Movie } from "../types/movie";

export async function getMovies(): Promise<Movie[]> {
  return apiRequest<Movie[]>("/api/movies");
}

export async function getMovieById(
  id: string
): Promise<Movie> {
  return apiRequest<Movie>(
    `/api/movies/${encodeURIComponent(id)}`
  );
}
