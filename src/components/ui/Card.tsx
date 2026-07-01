import type { ComponentProps } from "@/types";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentProps {
  as?: "div" | "article" | "section";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  as: Tag = "div",
  hover = false,
  padding = "md",
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-neutral-200/50 bg-white shadow-[0_1px_4px_-1px_rgba(0,0,0,0.02)] dark:border-neutral-800/50 dark:bg-neutral-900",
        paddingClasses[padding],
        hover &&
          "transition-all duration-300 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.06)] hover:border-neutral-300/60 dark:hover:border-neutral-700/60",
        className
      )}
    >
      {children}
    </Tag>
  );
}
