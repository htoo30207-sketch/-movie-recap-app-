import type { ReactNode } from "react";

interface TooltipProps {
  text: string;
  children: ReactNode;
}

export default function Tooltip({ text, children }: TooltipProps) {
  return (
    <span
      title={text}
      style={{
        display: "inline-flex",
        cursor: "help",
      }}
    >
      {children}
    </span>
  );
}
