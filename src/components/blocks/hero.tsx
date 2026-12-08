import { AiConsole } from "../ai-console";
import { ButtonLink, Eyebrow, Highlight, PageHero, Stat } from "../ui";
import type { BlockOf } from "./types";

/** Page hero: centred text, or text beside the AI console illustration. */
export function HeroBlock({ block }: { block: BlockOf<"hero"> }) {
  const buttons = block.buttons?.length ? (
    <div className={`mt-9 flex flex-wrap gap-3 ${block.visual === "aiConsole" ? "" : "justify-center"}`}>
      {block.buttons.map((b) => (
        <ButtonLink
          key={b.id ?? b.href}
          href={b.href}
          variant={b.style === "secondary" ? "secondary" : "primary"}
          icon={b.style === "secondary" ? undefined : "arrowRight"}
        >
          {b.label}
        </ButtonLink>
      ))}
    </div>
  ) : null;

  const stats = block.stats?.length ? (
    <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
      {block.stats.map((s) => (
        <Stat key={s.id ?? s.label} value={s.value} label={s.label} />
      ))}
    </dl>
  ) : null;

  if (block.visual !== "aiConsole") {
    return (
      <PageHero heading={block}>
        {buttons}
        {stats && <div className="mx-auto flex justify-center">{stats}</div>}
      </PageHero>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_70%_30%,black_20%,transparent_70%)]" />
      <div className="container-page relative grid items-center gap-16 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl">
            <Highlight text={block.title} />
          </h1>
          {block.lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">{block.lead}</p>}
          {buttons}
          {stats}
        </div>
        <div className="lg:pl-6">
          <AiConsole badge={block.consoleBadge} />
        </div>
      </div>
    </section>
  );
}
