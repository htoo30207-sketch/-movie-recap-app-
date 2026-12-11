
export interface Movie {
  id: string;
  title: string;
  image?: string;
  description?: string;
  year?: number;
  genre?: string;
  videoUrl?: string;
}

export interface MovieData {
  movies: Movie[];
}
