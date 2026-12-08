import { ButtonLink, CheckList } from "../ui";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Plan / engagement cards; one can be highlighted as "Most popular". */
export function PricingBlock({ block }: { block: BlockOf<"pricing"> }) {
  return (
    <Section background={block.background} heading={block.heading}>
      <div className="grid gap-6 lg:grid-cols-3">
        {block.plans?.map((plan, i) => {
          const featured = Boolean(plan.featured);
          return (
            <div
              key={plan.id ?? i}
              className={`relative flex flex-col rounded-3xl p-8 ${
                featured ? "bg-brand-600 text-white shadow-2xl shadow-brand-600/30" : "border border-line bg-white"
              }`}
            >
              {featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-signal px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900">
                  Most popular
                </span>
              )}
              {plan.duration && (
                <p
                  className={`font-mono text-xs uppercase tracking-widest ${featured ? "text-brand-100" : "text-brand-600"}`}
                >
                  {plan.duration}
                </p>
              )}
              <h3 className={`mt-2 text-2xl font-extrabold ${featured ? "text-white" : ""}`}>{plan.name}</h3>
              {plan.body && (
                <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-brand-50" : "text-ink-500"}`}>
                  {plan.body}
                </p>
              )}
              <div className="mt-6 flex-1">
                <CheckList
                  items={plan.points}
                  className="space-y-3"
                  iconClassName={featured ? "text-signal-soft" : "text-brand-600"}
                />
              </div>
              {plan.button?.label && plan.button.href && (
                <ButtonLink href={plan.button.href} variant={featured ? "light" : "secondary"} className="mt-8">
                  {plan.button.label}
                </ButtonLink>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
