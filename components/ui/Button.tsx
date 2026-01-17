import Link from "next/link";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href?: string;
  label: string;
  variant?: ButtonVariant;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-paper hover:bg-accent-strong",
  secondary: "bg-paper text-ink hover:bg-surface",
  ghost: "border border-ink/15 text-ink hover:bg-paper/70",
};

export default function Button({
  href,
  label,
  variant = "primary",
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition";
  const classes = cn(base, variantClasses[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return <button className={classes}>{label}</button>;
}
