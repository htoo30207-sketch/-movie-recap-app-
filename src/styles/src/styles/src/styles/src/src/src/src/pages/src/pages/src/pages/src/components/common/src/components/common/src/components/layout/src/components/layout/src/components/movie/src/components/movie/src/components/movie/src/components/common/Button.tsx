
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  children,
  variant = "primary",
  ...props
}: ButtonProps) {
  const colors = {
    primary: "#6366f1",
    secondary: "#27324a",
    danger: "#dc2626",
  };

  return (
    <button
      {...props}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: 8,
        background: colors[variant],
        color: "#fff",
        cursor: "pointer",
        ...props.style,
      }}
    >
      {children}
    </button>
  );
}
