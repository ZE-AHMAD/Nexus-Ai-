import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";

export function Cta() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 dark:from-black dark:via-neutral-950 dark:to-black" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_60%)]" />

      <Container className="relative text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-neutral-700/50 bg-neutral-800/50 px-4 py-1.5 text-xs text-neutral-400 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Join 12,000+ teams
        </div>

        <h2 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Ready to ship smarter?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-neutral-400">
          Start building with NEXUS today. No credit card required. Full access
          for 14 days.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center rounded-xl bg-white px-6 text-sm font-medium text-neutral-900 transition-all duration-300 hover:bg-neutral-100 active:scale-[0.98]">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
          <button className="inline-flex h-11 items-center rounded-xl border border-neutral-700 bg-neutral-800/50 px-6 text-sm font-medium text-neutral-300 transition-all duration-300 hover:bg-neutral-700/50 active:scale-[0.98]">
            Talk to Sales
          </button>
        </div>
      </Container>
    </section>
  );
}
