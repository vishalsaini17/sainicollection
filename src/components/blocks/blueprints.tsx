import { getCollection } from "@/lib/cms";
import { Icon } from "../icons";
import { Chip, IconBadge } from "../ui";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Projects of type "AI blueprint" from Content → Projects. */
export async function BlueprintsBlock({ block }: { block: BlockOf<"blueprints"> }) {
  const blueprints = await getCollection("projects", { type: { equals: "blueprint" } });
  if (!blueprints.length) return null;

  return (
    <Section background={block.background} heading={block.heading}>
      <div className="grid gap-6 lg:grid-cols-3">
        {blueprints.map((b) => (
          <article key={b.id} className="flex flex-col rounded-3xl border border-line bg-white p-8">
            <IconBadge name={b.icon} />
            <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
            {b.problem && (
              <>
                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-400">Problem</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">{b.problem}</p>
              </>
            )}
            {b.solution && (
              <>
                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-brand-600">AI solution</p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-600">{b.solution}</p>
              </>
            )}
            {b.tags && b.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {b.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      {block.footnote && (
        <p className="mt-10 flex items-center justify-center gap-2 text-sm text-ink-500">
          <Icon name="sparkles" className="size-4 text-brand-600" />
          {block.footnote}
        </p>
      )}
    </Section>
  );
}
