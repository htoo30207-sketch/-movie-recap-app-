interface BadgeProps {
  children: React.ReactNode;
  color?: string;
}

export default function Badge({
  children,
  color = "#6366f1",
}: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "5px 10px",
        borderRadius: 20,
        background: color,
        color: "#ffffff",
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}
