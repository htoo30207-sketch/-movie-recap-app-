interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ marginBottom: 8 }}>{title}</h2>
      {subtitle && (
        <p className="muted">{subtitle}</p>
      )}
    </div>
  );
}
