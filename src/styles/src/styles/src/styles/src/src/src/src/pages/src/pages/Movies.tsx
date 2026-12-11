
import { Link } from "react-router-dom";

export default function Movies() {
  return (
    <main className="page">
      <Link to="/">← Home</Link>

      <h1 style={{ marginTop: 24 }}>Movies</h1>
      <p className="muted">
        Your movie collection will appear here.
      </p>

      <div className="card" style={{ padding: 24 }}>
        <h2>No movies yet</h2>
        <p>Movie data will be loaded here.</p>
      </div>
    </main>
  );
}
