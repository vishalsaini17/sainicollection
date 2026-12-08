import { Icon } from "../icons";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Numbered process steps with arrows between them. */
export function StepsBlock({ block }: { block: BlockOf<"steps"> }) {
  const steps = block.items ?? [];
  return (
    <Section background={block.background} heading={block.heading}>
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.id ?? i} className="relative rounded-2xl border border-line bg-white p-7">
            <span className="font-mono text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
            {step.body && <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.body}</p>}
            {i < steps.length - 1 && (
              <Icon
                name="arrowRight"
                className="absolute -right-4 top-1/2 z-10 hidden size-6 -translate-y-1/2 rounded-full bg-white p-1 text-brand-400 ring-1 ring-line lg:block"
              />
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
