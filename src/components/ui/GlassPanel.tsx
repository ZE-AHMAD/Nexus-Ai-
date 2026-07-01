import type { ComponentProps } from "@/types";
import { cn } from "@/lib/utils";

type GlassIntensity = "light" | "medium" | "heavy";

interface GlassPanelProps extends ComponentProps {
  as?: "div" | "section" | "article";
  intensity?: GlassIntensity;
}

const intensityClasses: Record<GlassIntensity, string> = {
  light:
    "bg-white/50 backdrop-blur-sm dark:bg-neutral-950/30",
  medium:
    "bg-white/70 backdrop-blur-md dark:bg-neutral-950/50",
  heavy:
    "bg-white/85 backdrop-blur-2xl dark:bg-neutral-950/75",
};

export function GlassPanel({
  children,
  className,
  as: Tag = "div",
  intensity = "medium",
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-neutral-200/40 shadow-[0_1px_4px_-1px_rgba(0,0,0,0.02)] dark:border-neutral-800/40",
        intensityClasses[intensity],
        className
      )}
    >
      {children}
    </Tag>
  );
}
