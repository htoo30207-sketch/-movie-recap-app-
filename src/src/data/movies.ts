export interface Movie {
  id: string;
  title: string;
  image: string;
  description: string;
  year: number;
  genre: string;
}

const movies: Movie[] = [
  {
    id: "movie-1",
    title: "The Adventure",
    image: "https://placehold.co/400x600",
    description: "An exciting adventure story.",
    year: 2025,
    genre: "Adventure",
  },
  {
    id: "movie-2",
    title: "The Mystery",
    image: "https://placehold.co/400x600",
    description: "A mysterious story full of surprises.",
    year: 2024,
    genre: "Mystery",
  },
  {
    id: "movie-3",
    title: "The Last Hero",
    image: "https://placehold.co/400x600",
    description: "A hero faces his greatest challenge.",
    year: 2025,
    genre: "Action",
  },
];

export default movies;
