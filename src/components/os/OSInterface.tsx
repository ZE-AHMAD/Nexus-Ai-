"use client";

import {
  Sparkles,
  Terminal,
  Code2,
  MessageSquare,
  Settings,
  Trash2,
  Folder,
  Globe,
  Music,
  Monitor,
  Wifi,
  BatteryFull,
  Bell,
  X,
  SkipBack,
  SkipForward,
  Play,
  Sun,
  Moon,
  Bluetooth,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

const trafficLights = (
  <div className="flex items-center gap-1.5">
    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/40 dark:bg-neutral-600" />
    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/40 dark:bg-neutral-600" />
    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/40 dark:bg-neutral-600" />
  </div>
);



const timeString = new Date().toLocaleTimeString("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
const dateString = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
});

const menuItems = ["File", "Edit", "View", "Go", "Window", "Help"];

const sidebarApps = [
  { icon: Folder, label: "Finder", active: true },
  { icon: Terminal, label: "Terminal" },
  { icon: Code2, label: "Code" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
  { icon: Trash2, label: "Trash" },
];

const dockApps = [
  { icon: Folder, label: "Finder", active: true },
  { icon: Globe, label: "Browser" },
  { icon: Terminal, label: "Terminal" },
  { icon: Code2, label: "Code" },
  { icon: Music, label: "Music" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
  { icon: Monitor, label: "System" },
];

const notifications = [
  {
    app: "Code Agent",
    title: "Build complete",
    message: "PR #1423 merged successfully",
    time: "2m ago",
  },
  {
    app: "Data Agent",
    title: "Report ready",
    message: "Q3 analytics generated",
    time: "15m ago",
  },
  {
    app: "System",
    title: "Update available",
    message: "NEXUS OS v3.1 ready to install",
    time: "1h ago",
  },
  {
    app: "Deploy Agent",
    title: "Deployment live",
    message: "Staging environment updated",
    time: "2h ago",
  },
];

const quickToggles = [
  { icon: Wifi, label: "WiFi", active: true },
  { icon: Bluetooth, label: "Bluetooth", active: true },
  { icon: Moon, label: "Dark Mode", active: true },
  { icon: ShieldAlert, label: "DND", active: false },
];

function OSWallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-indigo-950/40 to-neutral-950" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute left-1/4 top-1/4 h-[30rem] w-[30rem] rounded-full bg-primary-500/8 blur-[150px]" />
      <div className="absolute right-1/3 bottom-1/3 h-[20rem] w-[20rem] rounded-full bg-accent-500/6 blur-[120px]" />
      <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-primary-500/5 via-transparent to-transparent blur-[140px]" />
    </div>
  );
}

function OSTopBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-50 flex h-11 items-center justify-between border-b border-white/5 bg-black/40 px-4 backdrop-blur-2xl">
      <div className="flex items-center gap-1">
        <div className="mr-2 flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-primary-400" />
          <span className="text-xs font-semibold text-white/90">NEXUS</span>
        </div>
        {menuItems.map((item) => (
          <button
            key={item}
            className="rounded-md px-2.5 py-1 text-[11px] font-medium text-white/60 transition-colors hover:bg-white/5 hover:text-white/90"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Wifi className="h-3.5 w-3.5 text-white/50" />
        <BatteryFull className="h-3.5 w-3.5 text-white/50" />
        <div className="flex items-center gap-2 text-[11px]" suppressHydrationWarning>
          <span className="font-medium text-white/70">{timeString}</span>
          <span className="text-white/40">{dateString}</span>
        </div>
      </div>
    </div>
  );
}

function OSSidebar() {
  return (
    <aside className="relative z-30 flex w-14 flex-col items-center gap-1 border-r border-white/5 bg-black/20 py-3 backdrop-blur-xl">
      {sidebarApps.map((app) => (
        <button
          key={app.label}
          className={cn(
            "flex w-10 flex-col items-center gap-0.5 rounded-xl py-2 text-[9px] transition-all duration-200",
            app.active
              ? "bg-white/10 text-white"
              : "text-white/40 hover:bg-white/5 hover:text-white/70"
          )}
        >
          <app.icon className="h-4 w-4" />
          <span>{app.label}</span>
        </button>
      ))}
    </aside>
  );
}

function OSFloatingWindow({
  title,
  children,
  className,
  width = "w-80",
  height = "h-64",
  top,
  left,
  right,
  bottom,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  width?: string;
  height?: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}) {
  return (
    <div
      className={cn(
        "absolute rounded-xl border border-white/10 bg-neutral-900/80 shadow-2xl shadow-black/40 backdrop-blur-2xl",
        width,
        height,
        className
      )}
      style={{ top, left, right, bottom }}
    >
      <div className="flex items-center justify-between border-b border-white/5 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          {trafficLights}
          <span className="text-[11px] font-medium text-white/60">{title}</span>
        </div>
        <button className="rounded-md p-0.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/60">
          <X className="h-3 w-3" />
        </button>
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  );
}

function OSTerminalWindow() {
  return (
    <OSFloatingWindow
      title="terminal"
      width="w-96"
      height="h-72"
      top="10%"
      left="8%"
    >
      <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
        <p className="text-primary-400">
          <span className="text-accent-400">nexus@os</span>
          <span className="text-white/40">:</span>
          <span className="text-primary-400">~</span>
          <span className="text-white/40">$</span> ./status
        </p>
        <p className="text-white/70">Active agents: 12</p>
        <p className="text-white/70">Memory: 2.4 GB / 8 GB</p>
        <p className="text-white/70">Uptime: 14d 6h 32m</p>
        <p className="text-white/40 mt-2">
          <span className="text-accent-400">nexus@os</span>
          <span className="text-white/40">:</span>
          <span className="text-primary-400">~</span>
          <span className="text-white/40">$</span>{" "}
          <span className="animate-pulse text-white">▊</span>
        </p>
      </div>
    </OSFloatingWindow>
  );
}

function OSCodeWindow() {
  return (
    <OSFloatingWindow
      title="agent.ts — code"
      width="w-80"
      height="h-60"
      bottom="18%"
      left="22%"
    >
      <div className="space-y-1 font-mono text-[10px] leading-relaxed">
        <p className="text-primary-400">import &#123; Nexus &#125; from &apos;@nexus/ai&apos;</p>
        <p className="text-white/40">&nbsp;</p>
        <p className="text-white/50">const agent = new Nexus.Agent(&#123;</p>
        <p className="ml-3 text-accent-400">
          model: <span className="text-white/70">&apos;nexus-4&apos;</span>,
        </p>
        <p className="ml-3 text-accent-400">
          tasks: <span className="text-white/70">[&apos;analyze&apos;]</span>,
        </p>
        <p className="text-white/50">&#125;);</p>
        <p className="text-white/40">&nbsp;</p>
        <p className="text-primary-300">await</p>
        <p className="text-white/50">&nbsp;&nbsp;.agent</p>
        <p className="text-white/50">&nbsp;&nbsp;.run();</p>
      </div>
    </OSFloatingWindow>
  );
}

function OSDataWindow() {
  return (
    <OSFloatingWindow
      title="analytics — preview"
      width="w-72"
      height="h-56"
      top="15%"
      right="28%"
    >
      <div className="space-y-3">
        <div className="flex items-end gap-1" style={{ height: 60 }}>
          {[45, 62, 38, 80, 55, 72, 48, 90].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${h}%`,
                background: `linear-gradient(to top, #6366f1, #06b6d4)`,
                opacity: 0.5 + (h / 90) * 0.5,
              }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Requests", value: "12.4k" },
            { label: "Latency", value: "42ms" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-white/5 bg-white/5 px-2.5 py-2"
            >
              <p className="text-[9px] uppercase tracking-wider text-white/40">
                {s.label}
              </p>
              <p className="text-sm font-semibold text-white/90">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </OSFloatingWindow>
  );
}

function OSWeatherWidget() {
  return (
    <div className="absolute bottom-[22%] right-8 z-10 w-36 rounded-xl border border-white/10 bg-neutral-900/60 px-4 py-3.5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <Sun className="h-6 w-6 text-amber-400" />
        <span className="text-lg font-bold text-white">72</span>
      </div>
      <p className="mt-1 text-[10px] font-medium text-white/60">Sunny</p>
      <p className="text-[9px] text-white/40">San Francisco</p>
    </div>
  );
}

function OSMusicWidget() {
  return (
    <div className="absolute bottom-[22%] right-44 z-10 w-48 rounded-xl border border-white/10 bg-neutral-900/60 px-4 py-3.5 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary-500/20">
          <Music className="h-4 w-4 text-primary-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-medium text-white/90">
            Neural Symphony
          </p>
          <p className="truncate text-[10px] text-white/50">NEXUS</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <SkipBack className="h-3.5 w-3.5 text-white/40 hover:text-white/70" />
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
          <Play className="ml-0.5 h-3 w-3 text-white" />
        </span>
        <SkipForward className="h-3.5 w-3.5 text-white/40 hover:text-white/70" />
      </div>
    </div>
  );
}

function OSNotificationCenter() {
  return (
    <div className="absolute right-0 top-12 z-40 h-[calc(100%-3rem-5rem)] w-72 border-l border-white/5 bg-black/40 backdrop-blur-2xl">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell className="h-3.5 w-3.5 text-white/60" />
          <span className="text-xs font-semibold text-white/80">
            Notifications
          </span>
        </div>
        <button className="text-[10px] font-medium text-primary-400 hover:text-primary-300">
          Clear all
        </button>
      </div>

      <div className="space-y-1 p-3">
        {notifications.map((n) => (
          <div
            key={n.title + n.message}
            className="rounded-xl border border-white/5 bg-white/5 px-3.5 py-3 transition-colors hover:bg-white/[0.08]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium text-primary-400">
                {n.app}
              </span>
              <span className="text-[9px] text-white/30">{n.time}</span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-white/80">
              {n.title}
            </p>
            <p className="text-[10px] text-white/50">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OSQuickSettings() {
  return (
    <div className="absolute right-4 top-14 z-50 w-44 rounded-xl border border-white/10 bg-neutral-900/90 p-3 shadow-2xl backdrop-blur-2xl">
      <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
        Quick Settings
      </p>
      <div className="grid grid-cols-2 gap-2">
        {quickToggles.map((toggle) => (
          <button
            key={toggle.label}
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg py-2 text-[9px] transition-all",
              toggle.active
                ? "bg-primary-500/15 text-primary-400"
                : "bg-white/5 text-white/40 hover:bg-white/10"
            )}
          >
            <toggle.icon className="h-3.5 w-3.5" />
            <span>{toggle.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function OSDock() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-40 flex h-20 items-end justify-center pb-2">
      <div className="flex items-end gap-1 rounded-2xl border border-white/5 bg-black/40 px-3 py-2 backdrop-blur-2xl">
        {dockApps.map((app) => (
          <button
            key={app.label}
            className={cn(
              "group relative flex flex-col items-center rounded-xl px-3 py-2 transition-all duration-200 hover:bg-white/5",
              app.active && "bg-white/[0.04]"
            )}
          >
            <app.icon className="h-5 w-5 text-white/70 transition-all duration-200 group-hover:text-white" />
            <span
              className={cn(
                "mt-1.5 h-1 w-1 rounded-full transition-all",
                app.active ? "bg-white/60" : "bg-transparent"
              )}
            />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-neutral-800 px-2 py-1 text-[9px] text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
              {app.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function OSInterface() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <OSWallpaper />
      <OSTopBar />
      <OSSidebar />
      <OSNotificationCenter />
      <OSQuickSettings />

      <div className="relative z-10 h-full w-full pl-14 pt-11 pr-72 pb-20">
        <OSTerminalWindow />
        <OSCodeWindow />
        <OSDataWindow />
        <OSWeatherWidget />
        <OSMusicWidget />
      </div>

      <OSDock />
    </section>
  );
}
