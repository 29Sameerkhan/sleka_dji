interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark";
}

export function GlassCard({ children, className = "", variant = "light" }: GlassCardProps) {
  const baseStyles = "rounded-[2rem] p-6 transition";
  const lightStyles = "border border-[color:var(--border-light)] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]";
  const darkStyles = "border border-[color:var(--border-dark)] bg-[color:var(--surface-dark)] shadow-[0_40px_120px_rgba(0,229,204,0.08)] hover:border-[color:rgba(255,255,255,0.15)] hover:shadow-[0_40px_140px_rgba(0,229,204,0.16)]";
  
  return (
    <div className={`${baseStyles} ${variant === "dark" ? darkStyles : lightStyles} ${className}`}>
      {children}
    </div>
  );
}
