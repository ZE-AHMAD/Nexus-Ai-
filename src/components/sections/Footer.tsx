import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";

const footerLinks = [
  {
    title: "Platform",
    links: ["Features", "Workspace", "Automation", "Assistant", "Pricing"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API Reference", "Guides", "Status"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200/40 bg-neutral-50/50 dark:border-neutral-800/40 dark:bg-neutral-950/30">
      <Container>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary-500" />
              <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
                NEXUS
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              The AI platform that amplifies your potential. Build, deploy, and
              scale intelligent agents from one workspace.
            </p>
            <div className="mt-6 flex gap-5">
              {["Twitter", "GitHub", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs text-neutral-400 transition-colors hover:text-neutral-600 dark:hover:text-neutral-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-400 dark:text-neutral-500">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200/40 py-6 text-center text-[11px] text-neutral-400 dark:border-neutral-800/40 dark:text-neutral-500">
          &copy; {new Date().getFullYear()} NEXUS AI, Inc. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
