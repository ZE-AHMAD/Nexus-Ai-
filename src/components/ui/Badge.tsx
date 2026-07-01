import type { ComponentProps } from "@/types";
import { cn } from "@/lib/utils";

type BadgeVariant = "primary" | "accent" | "neutral";
type BadgeSize = "sm" | "md";

interface BadgeProps extends ComponentProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary:
    "text-primary-600 bg-primary-50 dark:text-primary-300 dark:bg-primary-500/10",
  accent:
    "text-accent-600 bg-accent-50 dark:text-accent-300 dark:bg-accent-500/10",
  neutral:
    "text-neutral-500 bg-neutral-100 dark:text-neutral-400 dark:bg-neutral-800",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({
  children,
  className,
  variant = "primary",
  size = "sm",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
