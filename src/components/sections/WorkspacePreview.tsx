import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { label: "Overview", active: true },
  { label: "Agents", active: false },
  { label: "Conversations", active: false },
  { label: "Knowledge", active: false },
  { label: "Settings", active: false },
];

const activityItems = [
  {
    agent: "Code Agent",
    action: "Merged PR #1423 — auth refactor",
    time: "2m ago",
    initial: "C",
  },
  {
    agent: "Data Agent",
    action: "Generated Q3 analytics report",
    time: "15m ago",
    initial: "D",
  },
  {
    agent: "Deploy Agent",
    action: "Deployed v2.4.1 to production",
    time: "1h ago",
    initial: "D",
  },
  {
    agent: "Review Agent",
    action: "Approved 3 pull requests",
    time: "2h ago",
    initial: "R",
  },
];

const statCards = [
  { label: "Active Agents", value: "12" },
  { label: "Tasks Today", value: "147" },
  { label: "Avg Response", value: "1.2s" },
];

export function WorkspacePreview() {
  return (
    <Section id="workspace" padding="lg" className="bg-neutral-50 dark:bg-neutral-950/50">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="primary" size="md">
            Interactive Workspace
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Your command center
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            Manage agents, monitor activity, and collaborate — all from one
            unified interface.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl border border-neutral-200/40 bg-white shadow-[0_8px_30px_-4px_rgba(0,0,0,0.04)] dark:border-neutral-800/40 dark:bg-neutral-900">
          <div className="flex min-h-[28rem] flex-col lg:flex-row">
            <aside className="w-full border-b border-neutral-100 p-3 lg:w-48 lg:border-b-0 lg:border-r dark:border-neutral-800">
              <nav className="flex gap-0.5 lg:flex-col">
                {sidebarItems.map((item) => (
                  <button
                    key={item.label}
                    className={cn(
                      "flex-1 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors lg:flex-none",
                      item.active
                        ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white"
                        : "text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </aside>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-neutral-400 dark:text-neutral-500">
                    Workspace
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-neutral-900 dark:text-white">
                    nexus-ai-platform
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200/60 bg-neutral-50 px-2.5 py-1 text-[10px] font-medium text-neutral-500 dark:border-neutral-700/60 dark:bg-neutral-800 dark:text-neutral-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  operational
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {statCards.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3.5 dark:border-neutral-800 dark:bg-neutral-800/30"
                  >
                    <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex-1">
                <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                  Activity
                </p>
                <div className="mt-2.5 space-y-1">
                  {activityItems.map((item) => (
                    <div
                      key={item.action}
                      className="flex items-center justify-between rounded-lg border border-neutral-100 bg-white px-3.5 py-2.5 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800/60"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-neutral-100 text-[10px] font-medium text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                          {item.initial}
                        </span>
                        <div>
                          <p className="text-sm text-neutral-800 dark:text-neutral-200">
                            {item.action}
                          </p>
                          <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
                            {item.agent}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
