import type { ComponentProps } from "@/types";
import { cn } from "@/lib/utils";

type SectionPadding = "none" | "sm" | "md" | "lg" | "xl";

interface SectionProps extends ComponentProps {
  as?: "section" | "div" | "article";
  padding?: SectionPadding;
  id?: string;
}

const paddingClasses: Record<SectionPadding, string> = {
  none: "",
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
  xl: "py-24 md:py-40",
};

export function Section({
  children,
  className,
  as: Tag = "section",
  padding = "md",
  id,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn("relative", paddingClasses[padding], className)}
    >
      {children}
    </Tag>
  );
}
