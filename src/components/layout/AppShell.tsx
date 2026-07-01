import type { ComponentProps } from "@/types";
import { cn } from "@/lib/utils";

interface AppShellProps extends ComponentProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export function AppShell({
  children,
  header,
  footer,
  className,
}: AppShellProps) {
  return (
    <div className={cn("flex min-h-screen flex-col", className)}>
      {header && (
        <header className="sticky top-0 z-50 w-full border-b border-neutral-200/50 bg-white/80 backdrop-blur-lg dark:border-neutral-800/50 dark:bg-neutral-950/80">
          {header}
        </header>
      )}
      <main className="flex-1">{children}</main>
      {footer && <footer>{footer}</footer>}
    </div>
  );
}
