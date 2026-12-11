interface EmptyStateProps {
  title: string;
  message?: string;
}

export default function EmptyState({
  title,
  message,
}: EmptyStateProps) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "48px 20px",
        background: "#111827",
        borderRadius: 16,
      }}
    >
      <h2>{title}</h2>
      {message && <p className="muted">{message}</p>}
    </div>
  );
}
