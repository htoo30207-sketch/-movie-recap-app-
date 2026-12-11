
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Movies() {
  const [search, setSearch] = useState("");

  return (
    <main className="page">
      <Link to="/">← Home</Link>

      <h1 style={{ marginTop: 24 }}>Movies</h1>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search movies..."
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 10,
          marginBottom: 24,
        }}
      />

      <div className="card" style={{ padding: 24 }}>
        <h2>No movies yet</h2>
        <p className="muted">
          Movie data will appear here.
        </p>
      </div>
    </main>
  );
}
