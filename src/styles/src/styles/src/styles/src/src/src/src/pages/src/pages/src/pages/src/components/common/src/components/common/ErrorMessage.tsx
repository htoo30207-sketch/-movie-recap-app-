
interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({
  message,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      style={{
        padding: 16,
        borderRadius: 12,
        background: "#3b1720",
        border: "1px solid #7f1d1d",
        color: "#fecaca",
      }}
    >
      {message}
    </div>
  );
}
