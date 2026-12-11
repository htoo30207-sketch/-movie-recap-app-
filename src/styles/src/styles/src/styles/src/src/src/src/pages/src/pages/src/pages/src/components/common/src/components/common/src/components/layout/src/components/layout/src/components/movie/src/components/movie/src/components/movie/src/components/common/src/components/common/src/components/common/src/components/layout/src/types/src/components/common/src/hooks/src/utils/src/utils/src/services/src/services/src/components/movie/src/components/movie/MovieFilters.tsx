
interface MovieFiltersProps {
  genre: string;
  onGenreChange: (genre: string) => void;
}

const genres = [
  "All",
  "Action",
  "Comedy",
  "Drama",
  "Romance",
  "Animation",
  "Fantasy",
];

export default function MovieFilters({
  genre,
  onGenreChange,
}: MovieFiltersProps) {
  return (
    <select
      value={genre}
      onChange={(event) => onGenreChange(event.target.value)}
      style={{
        padding: 12,
        borderRadius: 8,
        background: "#151d31",
        color: "#fff",
        border: "1px solid #27324a",
        marginBottom: 24,
      }}
    >
      {genres.map((item) => (
        <option
          key={item}
          value={item === "All" ? "" : item}
        >
          {item}
        </option>
      ))}
    </select>
  );
}
