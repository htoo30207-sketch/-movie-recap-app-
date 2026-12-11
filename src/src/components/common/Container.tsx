interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        width: "min(1100px, 92%)",
        margin: "0 auto",
      }}
    >
      {children}
    </div>
  );
}
