
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function Card({
  children,
  title,
  className = "",
}: CardProps) {
  return (
    <div className={`card ${className}`} style={{ padding: 20 }}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}
