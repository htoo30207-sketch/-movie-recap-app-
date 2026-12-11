
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header
      style={{
        padding: "18px 4%",
        background: "#151d31",
        borderBottom: "1px solid #27324a",
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Link to="/" style={{ fontWeight: 700, fontSize: 20 }}>
          Movie Recap AI
        </Link>

        <Link to="/movies">Movies</Link>
      </nav>
    </header>
  );
}
