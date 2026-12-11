
interface EmptyStateProps {
  title?: string;
  message?: string;
}

export default function EmptyState({
  title = "Nothing here yet",
  message = "There is no data to display.",
}: EmptyStateProps) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "48px 20px",
        color: "#9ca3af",
      }}
    >
      <h2 style={{ color: "#f9fafb" }}>{title}</h2>
      <p>{message}</p>
    </div>
  );
}
