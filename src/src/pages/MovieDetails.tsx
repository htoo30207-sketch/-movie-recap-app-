
import { Link, useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();

  return (
    <main className="page">
      <Link to="/movies">← Back to Movies</Link>

      <h1 style={{ marginTop: 24 }}>Movie Details</h1>

      <div className="card" style={{ padding: 24 }}>
        <p>Movie ID: {id}</p>
        <p className="muted">
          Movie information will appear here.
        </p>
      </div>
    </main>
  );
}
