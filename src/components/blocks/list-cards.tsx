import { Icon } from "../icons";
import { DotList, IconBadge } from "../ui";
import { gridColumns, Section } from "./section";
import type { BlockOf } from "./types";

/** Cards with an icon, a title and a bullet list (industries, tech stack). */
export function ListCardsBlock({ block }: { block: BlockOf<"listCards"> }) {
  const dark = block.background === "dark";
  return (
    <Section background={block.background} heading={block.heading}>
      <div className={gridColumns(block.columns)}>
        {block.items?.map((item, i) =>
          dark ? (
            <div key={item.id ?? i} className="rounded-2xl border border-white/10 bg-ink-800/60 p-7">
              <p className="flex items-center gap-2.5 font-semibold text-brand-400">
                <Icon name={item.icon} className="size-5" />
                {item.title}
              </p>
              <DotList dark items={item.points} className="mt-6" />
            </div>
          ) : (
            <div key={item.id ?? i} className="rounded-2xl border border-line bg-surface/60 p-7">
              <div className="flex items-center gap-3">
                <IconBadge name={item.icon} />
                <h3 className="text-lg font-bold">{item.title}</h3>
              </div>
              <DotList items={item.points} className="mt-5" />
            </div>
          ),
        )}
      </div>
    </Section>
  );
}
