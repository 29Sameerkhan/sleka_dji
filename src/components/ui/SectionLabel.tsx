interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`inline-flex rounded-full border border-[color:var(--accent)] bg-[color:var(--accent)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-[color:var(--text-primary)] ${className}`}
    >
      {children}
    </p>
  );
}
