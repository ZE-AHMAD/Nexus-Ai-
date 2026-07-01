import { Sparkles } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard — NEXUS AI",
};

const stats = [
  { label: "Active Projects", value: "12", change: "+3", positive: true },
  { label: "API Calls", value: "84.2K", change: "+12%", positive: true },
  { label: "Avg Response", value: "142ms", change: "-8ms", positive: true },
  { label: "Team Members", value: "8", change: "+2", positive: true },
];

const recentActivity = [
  { user: "Sarah Chen", action: "deployed pipeline to production", time: "2m ago" },
  { user: "Marcus Lee", action: "updated the AI model config", time: "15m ago" },
  { user: "Aisha Patel", action: "added new intent recognition flow", time: "1h ago" },
  { user: "James Wilson", action: "merged PR #1423 — analytics dashboard", time: "2h ago" },
  { user: "NEXUS Bot", action: "completed nightly data sync", time: "3h ago" },
];

const sidebarLinks = [
  { label: "Overview", href: "/dashboard", active: true },
  { label: "Projects", href: "#" },
  { label: "Analytics", href: "#" },
  { label: "Models", href: "#" },
  { label: "Settings", href: "#" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <aside className="hidden w-64 flex-col border-r border-neutral-200/60 bg-white p-6 dark:border-neutral-800/60 dark:bg-neutral-900 lg:flex">
        <Link href="/" className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-primary-500" />
          <span className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            NEXUS
          </span>
        </Link>

        <nav className="mt-10 flex flex-col gap-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                link.active
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <Link
            href="/"
            className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            ← Back to site
          </Link>
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b border-neutral-200/60 bg-white px-6 dark:border-neutral-800/60 dark:bg-neutral-900">
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              Home
            </Link>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-sm font-medium text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
              SC
            </div>
          </div>
        </header>

        <main className="p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-neutral-200/40 bg-white p-5 dark:border-neutral-800/40 dark:bg-neutral-900"
              >
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <p className="text-2xl font-semibold text-neutral-900 dark:text-white">
                    {stat.value}
                  </p>
                  <span
                    className={`text-sm font-medium ${
                      stat.positive
                        ? "text-success"
                        : "text-red-500"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-neutral-200/40 bg-white p-6 dark:border-neutral-800/40 dark:bg-neutral-900">
              <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                Recent Activity
              </h2>
              <div className="mt-4 space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                      {item.user.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">
                        <span className="font-medium text-neutral-900 dark:text-white">
                          {item.user}
                        </span>{" "}
                        {item.action}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-400">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200/40 bg-white p-6 dark:border-neutral-800/40 dark:bg-neutral-900">
              <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                Quick Actions
              </h2>
              <div className="mt-4 grid gap-3">
                <Link
                  href="/"
                  className="rounded-lg border border-neutral-200/60 px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700/60 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Deploy new model
                </Link>
                <Link
                  href="/"
                  className="rounded-lg border border-neutral-200/60 px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700/60 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  View team analytics
                </Link>
                <Link
                  href="/"
                  className="rounded-lg border border-neutral-200/60 px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700/60 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Configure AI assistant
                </Link>
                <Link
                  href="/"
                  className="rounded-lg border border-neutral-200/60 px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700/60 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Invite team members
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
