interface DividerProps {
  spacing?: number;
}

export default function Divider({ spacing = 24 }: DividerProps) {
  return (
    <hr
      style={{
        border: 0,
        borderTop: "1px solid #374151",
        margin: `${spacing}px 0`,
      }}
    />
  );
}
