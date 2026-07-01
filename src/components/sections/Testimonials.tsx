import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "NEXUS transformed our engineering workflow. What used to take our team of 10 a full sprint now happens in hours. The autonomous agents are genuinely impressive.",
    name: "Sarah Chen",
    role: "VP of Engineering, Vercel",
    initials: "SC",
    size: "large",
  },
  {
    quote:
      "We evaluated every AI platform on the market. NEXUS won on execution quality, developer experience, and security. It's not even close.",
    name: "Marcus Rivera",
    role: "CTO, Linear",
    initials: "MR",
    size: "small",
  },
  {
    quote:
      "We've automated 70% of our support triage with NEXUS agents. Response times dropped from hours to seconds, and our CSAT scores hit an all-time high.",
    name: "David Okonkwo",
    role: "Director of Product, Notion",
    initials: "DO",
    size: "small",
  },
  {
    quote:
      "The workspace alone sold us. Seeing exactly what agents are doing in real time, with full audit trails — that's the transparency we needed.",
    name: "Emily Nakamura",
    role: "Head of AI, Figma",
    initials: "EN",
    size: "large",
  },
];

export function Testimonials() {
  return (
    <Section padding="lg" className="bg-neutral-50 dark:bg-neutral-950/50">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="neutral" size="md">
            Trusted by Teams
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Loved by engineering leaders
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            Teams at the world&apos;s most innovative companies ship faster with
            NEXUS.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={cn(
                "rounded-2xl border border-neutral-200/40 bg-white p-7 shadow-[0_1px_4px_-1px_rgba(0,0,0,0.02)] dark:border-neutral-800/40 dark:bg-neutral-900",
                t.size === "large" ? "sm:row-span-2 sm:flex sm:flex-col sm:justify-between" : ""
              )}
            >
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
