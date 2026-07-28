import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-blue text-white hover:bg-accent-blue-light shadow-[0_0_0_1px_rgba(59,109,246,0.4)]",
  outline:
    "border border-current/30 text-current hover:bg-current/10",
  ghost: "text-current hover:opacity-70 px-0 py-0",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon = true,
  onClick,
  type,
}: {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
        {icon && <ArrowRight className="size-4" aria-hidden="true" />}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      {children}
      {icon && <ArrowRight className="size-4" aria-hidden="true" />}
    </button>
  );
}
