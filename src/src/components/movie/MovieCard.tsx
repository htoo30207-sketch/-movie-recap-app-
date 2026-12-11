
import { Link } from "react-router-dom";

interface MovieCardProps {
  id: string;
  title: string;
  image?: string;
  description?: string;
}

export default function MovieCard({
  id,
  title,
  image,
  description,
}: MovieCardProps) {
  return (
    <Link to={`/movie/${id}`}>
      <div className="card">
        {image && (
          <img
            src={image}
            alt={title}
            style={{
              width: "100%",
              height: 220,
              objectFit: "cover",
            }}
          />
        )}

        <div style={{ padding: 16 }}>
          <h3>{title}</h3>
          <p className="muted">{description}</p>
        </div>
      </div>
    </Link>
  );
}
