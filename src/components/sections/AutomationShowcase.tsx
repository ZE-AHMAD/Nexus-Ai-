import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const steps = [
  {
    badge: "Visual",
    title: "Drag. Connect. Automate.",
    description:
      "Build complex AI workflows without code. Trigger chains, conditionals, and loops — all connected visually.",
    nodes: [
      { label: "Trigger", type: "input" },
      { label: "Process", type: "process" },
      { label: "Decide", type: "diamond" },
      { label: "Output", type: "output" },
    ],
  },
  {
    badge: "SDK",
    title: "Code-native when you need it",
    description:
      "Full SDK support for TypeScript, Python, and Go. Drop NEXUS into your existing pipelines in minutes.",
    lines: [
      "import { Nexus } from '@nexus/ai'",
      "",
      "const agent = new Nexus.Agent({",
      "  model: 'nexus-4',",
      "  tasks: ['analyze', 'summarize'],",
      "});",
      "",
      "await agent.run();",
    ],
  },
  {
    badge: "Autonomous",
    title: "Goals, not instructions",
    description:
      "Give agents objectives, not step-by-step commands. NEXUS plans, iterates, and executes complex goals autonomously.",
    nodes: [
      { label: "Define", type: "input" },
      { label: "Plan", type: "process" },
      { label: "Execute", type: "process" },
      { label: "Verify", type: "diamond" },
      { label: "Complete", type: "output" },
    ],
  },
];

export function AutomationShowcase() {
  return (
    <Section id="automation" padding="lg">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="primary" size="md">
            Automation Engine
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            From idea to execution
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            Build once, automate forever. NEXUS handles the orchestration so
            your team focuses on impact.
          </p>
        </div>

        <div className="mt-16 space-y-24">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`flex flex-col items-center gap-12 lg:flex-row ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1">
                <Badge variant="accent" size="sm">
                  {step.badge}
                </Badge>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {step.description}
                </p>
                <Button variant="link" size="sm" className="mt-4">
                  Learn more
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="flex-1">
                <div className="overflow-hidden rounded-2xl border border-neutral-200/40 bg-neutral-50/50 p-6 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.02)] dark:border-neutral-800/40 dark:bg-neutral-900/50">
                  {"nodes" in step && step.nodes ? (
                    <div className="flex items-center justify-center gap-0">
                      {step.nodes.map((node: { label: string; type: string }, j: number) => (
                        <div key={node.label} className="flex items-center">
                          <div
                            className={cn(
                              "flex h-10 items-center justify-center rounded-lg border px-3 text-[11px] font-medium",
                              node.type === "input" &&
                                "border-primary-200 bg-primary-50 text-primary-700 dark:border-primary-800 dark:bg-primary-500/10 dark:text-primary-300",
                              node.type === "process" &&
                                "border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
                              node.type === "diamond" &&
                                "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-800 dark:bg-accent-500/10 dark:text-accent-300",
                              node.type === "output" &&
                                "border-success/30 bg-success/5 text-success dark:border-success/30 dark:bg-success/10"
                            )}
                          >
                            {node.label}
                          </div>
                          {step.nodes && j < step.nodes.length - 1 && (
                            <div className="mx-2 h-px w-6 bg-neutral-300 dark:bg-neutral-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-xl bg-neutral-900 p-4 font-mono text-[11px] leading-relaxed text-neutral-300 dark:bg-black">
                      {"lines" in step && step.lines &&
                        step.lines.map((line: string, j: number) => (
                          <div
                            key={j}
                            className={
                              line.startsWith("import")
                                ? "text-primary-400"
                                : line.includes("'@nexus/ai'")
                                  ? "text-accent-400"
                                  : line.startsWith("const")
                                    ? "text-white"
                                    : line.startsWith("  model")
                                      ? "text-accent-300"
                                      : line.startsWith("  tasks")
                                        ? "text-neutral-400"
                                        : line.startsWith("await")
                                          ? "text-primary-300"
                                          : ""
                            }
                          >
                            {line || "\u00A0"}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
