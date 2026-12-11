
interface MovieSortProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MovieSort({
  value,
  onChange,
}: MovieSortProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      style={{
        padding: 12,
        borderRadius: 8,
        background: "#151d31",
        color: "#fff",
        border: "1px solid #27324a",
        marginBottom: 24,
      }}
    >
      <option value="title">Title (A-Z)</option>
      <option value="year">Release Year</option>
    </select>
  );
}
