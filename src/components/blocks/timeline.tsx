import { Section } from "./section";
import type { BlockOf } from "./types";

/** Vertical timeline (e.g. company milestones). */
export function TimelineBlock({ block }: { block: BlockOf<"timeline"> }) {
  return (
    <Section background={block.background} heading={block.heading}>
      <ol className="relative mx-auto max-w-3xl border-l-2 border-brand-100 pl-8">
        {block.items?.map((t, i) => (
          <li key={t.id ?? i} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[41px] top-1 size-4 rounded-full border-4 border-white bg-brand-600 ring-2 ring-brand-100" />
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-600">{t.label}</p>
            <h3 className="mt-1 text-xl font-bold">{t.title}</h3>
            {t.body && <p className="mt-2 leading-relaxed text-ink-500">{t.body}</p>}
          </li>
        ))}
      </ol>
    </Section>
  );
}
