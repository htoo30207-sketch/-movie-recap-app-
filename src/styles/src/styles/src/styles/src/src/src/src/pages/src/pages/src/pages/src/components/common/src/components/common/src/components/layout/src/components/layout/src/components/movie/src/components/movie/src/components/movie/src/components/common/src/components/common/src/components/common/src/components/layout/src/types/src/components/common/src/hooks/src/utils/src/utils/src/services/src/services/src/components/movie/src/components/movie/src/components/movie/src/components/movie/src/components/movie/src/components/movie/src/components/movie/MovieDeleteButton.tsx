
interface MovieDeleteButtonProps {
  onDelete: () => void;
}

export default function MovieDeleteButton({
  onDelete,
}: MovieDeleteButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        if (window.confirm("Are you sure you want to delete this movie?")) {
          onDelete();
        }
      }}
      style={{
        padding: "8px 14px",
        background: "#dc2626",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  );
}
