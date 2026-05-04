import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href?: string;
  label: string;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-paper hover:bg-accent-strong",
  secondary: "border border-ink/10 bg-paper text-ink hover:bg-surface",
  ghost: "border border-ink/15 bg-transparent text-ink hover:bg-paper",
};

export default function Button({
  href,
  label,
  variant = "primary",
  className,
  disabled,
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200";
  const classes = cn(base, variantClasses[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, disabled && "cursor-not-allowed opacity-60")}
    >
      {label}
    </button>
  );
}
