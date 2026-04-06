import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary:
    "inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold text-[color:var(--text-primary)] transition hover:bg-[color:rgba(0,229,204,0.9)]",
  ghost:
    "inline-flex items-center justify-center rounded-full border border-[color:var(--text-primary)] bg-transparent px-6 py-3 text-sm font-semibold text-[color:var(--text-primary)] transition hover:bg-[rgb(0,229,204,0.08)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]",
};

type ButtonVariant = keyof typeof variants;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
