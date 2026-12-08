import { Icon } from "../icons";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Questions that open to show their answer (no JavaScript needed). */
export function FaqBlock({ block }: { block: BlockOf<"faq"> }) {
  return (
    <Section background={block.background} heading={block.heading} narrow>
      <div className="space-y-3">
        {block.items?.map((f, i) => (
          <details
            key={f.id ?? i}
            className="group rounded-2xl border border-line bg-white px-6 py-5 open:shadow-lg open:shadow-brand-900/5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
              {f.question}
              <Icon name="plus" className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink-500">{f.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
