
import { useState } from "react";
import type { Movie } from "../../types/movie";

interface MovieFormProps {
  onSubmit: (movie: Movie) => void;
  onCancel?: () => void;
}

export default function MovieForm({
  onSubmit,
  onCancel,
}: MovieFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      year: year ? Number(year) : undefined,
    });

    setTitle("");
    setDescription("");
    setYear("");
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: 20 }}>
      <h2>Add Movie</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Movie title"
        required
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        rows={3}
      />

      <input
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Release year"
      />

      <button type="submit">Save Movie</button>

      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
