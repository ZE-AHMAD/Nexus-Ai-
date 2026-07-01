import { Check } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    price: "29",
    description: "For individuals and small projects.",
    features: [
      "5 active agents",
      "1,000 tasks per month",
      "Basic analytics",
      "Community support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "99",
    description: "For teams that need more power.",
    features: [
      "Unlimited agents",
      "50,000 tasks per month",
      "Advanced analytics",
      "Priority support",
      "Unlimited team members",
      "Custom integrations",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: null,
    priceLabel: "Custom",
    description: "For organizations with advanced needs.",
    features: [
      "Everything in Pro",
      "Unlimited tasks",
      "Dedicated infrastructure",
      "24/7 support",
      "SSO & SCIM",
      "Custom model fine-tuning",
      "On-premise deployment",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingPreview() {
  return (
    <Section id="pricing" padding="lg">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="primary" size="md">
            Pricing
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            Start for free. Upgrade when you need to. No surprises.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:gap-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-7 transition-all duration-300",
                tier.popular
                  ? "border-primary-500/30 bg-white shadow-[0_4px_24px_-4px_rgba(99,102,241,0.08)] dark:border-primary-500/30 dark:bg-neutral-900"
                  : "border-neutral-200/50 bg-white shadow-[0_1px_4px_-1px_rgba(0,0,0,0.02)] dark:border-neutral-800/50 dark:bg-neutral-900"
              )}
            >
              {tier.popular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900 px-3.5 py-1 text-[10px] font-medium text-white dark:bg-white dark:text-neutral-900">
                  Most used
                </span>
              )}

              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    {tier.description}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                {tier.price ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                      ${tier.price}
                    </span>
                    <span className="text-sm text-neutral-400">/mo</span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    {tier.priceLabel}
                  </span>
                )}
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary-500" />
                    <span className="text-neutral-600 dark:text-neutral-400">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={cn(
                  "mt-8 inline-flex h-10 w-full items-center justify-center rounded-lg text-sm font-medium transition-all duration-300 active:scale-[0.98]",
                  tier.popular
                    ? "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                )}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
