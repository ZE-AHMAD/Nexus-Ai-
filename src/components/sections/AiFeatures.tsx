import { Brain, Zap, Shield, BarChart3 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

const primary = {
  icon: Brain,
  title: "Neural Processing",
  description:
    "Advanced reasoning powered by next-generation language models. NEXUS understands context, code, and intent across every interaction.",
};

const supporting = [
  {
    icon: Zap,
    title: "Real-time Execution",
    description:
      "Parallel processing across distributed agents. Watch your AI reason, code, and ship without bottlenecks.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "End-to-end encryption with SOC 2 compliance and granular access controls. Your data stays yours.",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description:
      "Dashboards for cost, latency, quality, and adoption — all updated in real time.",
  },
];

export function AiFeatures() {
  return (
    <Section id="features" padding="lg">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="accent" size="md">
            Platform Capabilities
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Everything you need
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            A unified platform that handles the complexity so you can focus on
            creating.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="relative h-full rounded-2xl border border-neutral-200/50 bg-gradient-to-b from-neutral-50 to-white p-8 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] dark:border-neutral-800/50 dark:from-neutral-900/50 dark:to-neutral-900">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500/10">
                <primary.icon className="h-5 w-5 text-primary-500" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-neutral-900 dark:text-white">
                {primary.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                {primary.description}
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { label: "Context window", value: "128K tokens" },
                  { label: "Languages", value: "95+" },
                  { label: "Avg. latency", value: "240ms" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between border-b border-neutral-100 pb-2 dark:border-neutral-800"
                  >
                    <span className="text-xs text-neutral-400 dark:text-neutral-500">
                      {stat.label}
                    </span>
                    <span className="text-xs font-medium text-neutral-900 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-3">
            {supporting.map((feature) => (
              <div
                key={feature.title}
                className="flex-1 rounded-2xl border border-neutral-200/50 bg-white p-6 shadow-[0_1px_4px_-1px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-neutral-300/60 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:border-neutral-800/50 dark:bg-neutral-900 dark:hover:border-neutral-700/60"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                    <feature.icon className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
