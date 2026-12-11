interface MovieSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MovieSearch({
  value,
  onChange,
}: MovieSearchProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search movies..."
      aria-label="Search movies"
      style={{
        width: "100%",
        padding: 14,
        borderRadius: 10,
        border: "1px solid #374151",
        background: "#111827",
        color: "#ffffff",
        marginBottom: 24,
      }}
    />
  );
}
