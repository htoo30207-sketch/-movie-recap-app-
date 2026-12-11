
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="page">
      <h1>Movie Recap AI</h1>
      <p className="muted">
        Welcome to your Movie Recap application.
      </p>

      <div className="card" style={{ padding: 24 }}>
        <h2>Start Exploring</h2>
        <p>Browse your movie collection.</p>
        <Link to="/movies">
          <button>View Movies</button>
        </Link>
      </div>
    </main>
  );
}
