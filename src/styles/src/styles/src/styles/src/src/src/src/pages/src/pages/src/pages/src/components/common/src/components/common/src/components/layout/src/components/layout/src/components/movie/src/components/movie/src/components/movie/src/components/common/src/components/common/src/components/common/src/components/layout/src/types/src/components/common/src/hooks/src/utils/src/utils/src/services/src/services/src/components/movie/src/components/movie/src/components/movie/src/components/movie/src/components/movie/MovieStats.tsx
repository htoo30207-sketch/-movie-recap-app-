
interface MovieStatsProps {
  total: number;
  genres?: number;
}

export default function MovieStats({
  total,
  genres = 0,
}: MovieStatsProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 16,
        marginBottom: 24,
      }}
    >
      <div className="card" style={{ padding: 20, flex: 1 }}>
        <p className="muted">Total Movies</p>
        <h2>{total}</h2>
      </div>

      <div className="card" style={{ padding: 20, flex: 1 }}>
        <p className="muted">Genres</p>
        <h2>{genres}</h2>
      </div>
    </div>
  );
}
