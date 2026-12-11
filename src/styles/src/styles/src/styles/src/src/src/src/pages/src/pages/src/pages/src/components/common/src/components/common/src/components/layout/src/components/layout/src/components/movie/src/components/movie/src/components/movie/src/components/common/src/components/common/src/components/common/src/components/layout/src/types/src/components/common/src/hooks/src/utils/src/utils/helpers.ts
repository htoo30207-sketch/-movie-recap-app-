
export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString();
}

export function truncateText(
  text: string,
  maxLength: number
): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

export function filterMovies<T extends { title: string }>(
  movies: T[],
  search: string
): T[] {
  const query = search.trim().toLowerCase();

  if (!query) return movies;

  return movies.filter((movie) =>
    movie.title.toLowerCase().includes(query)
  );
}
