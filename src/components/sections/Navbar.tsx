"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Workspace", href: "#workspace" },
  { label: "Automation", href: "#automation" },
  { label: "Assistant", href: "#assistant" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out",
        scrolled
          ? "border-b border-neutral-200/40 bg-white/75 shadow-[0_1px_0_0_rgba(0,0,0,0.02)] backdrop-blur-2xl dark:border-neutral-800/40 dark:bg-neutral-950/75"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-primary-500" />
          <span className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            NEXUS
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-lg px-3.5 py-2 text-[13px] font-medium text-neutral-500 transition-all duration-300 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button className="flex h-8 items-center gap-2 rounded-lg px-2.5 text-[13px] text-neutral-400 transition-colors hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300">
            <Search className="h-3.5 w-3.5" />
            <kbd className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] font-medium text-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-500">
              ⌘K
            </kbd>
          </button>

          <Link
            href="#"
            className="text-[13px] font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            Log in
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex h-8 items-center rounded-lg bg-neutral-900 px-4 text-[13px] font-medium text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <button className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-neutral-200/40 bg-white/95 dark:border-neutral-800/40 dark:bg-neutral-950/95 md:hidden",
          "transition-all duration-300 ease-out",
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-5">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3.5 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <hr className="my-4 border-neutral-200 dark:border-neutral-800" />

          <div className="flex flex-col gap-2">
            <span className="px-3.5 py-2 text-sm text-neutral-500 dark:text-neutral-400">
              Log in
            </span>
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
