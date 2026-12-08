import { IconBadge, SectionHeading } from "../ui";
import { gridColumns, Section } from "./section";
import type { BlockOf } from "./types";

/** Cards with an icon, title and text. Heading above the cards, or beside them. */
export function CardGridBlock({ block }: { block: BlockOf<"cardGrid"> }) {
  const dark = block.background === "dark";
  const cards = (
    <div className={gridColumns(block.columns)}>
      {block.items?.map((item, i) => (
        <div
          key={item.id ?? i}
          className={`rounded-2xl border p-7 ${dark ? "border-white/10 bg-ink-800/60" : "border-line bg-white"}`}
        >
          <IconBadge name={item.icon} dark={dark} />
          <h3 className={`mt-5 text-lg font-bold ${dark ? "text-white" : ""}`}>{item.title}</h3>
          {item.body && (
            <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-ink-400" : "text-ink-500"}`}>{item.body}</p>
          )}
        </div>
      ))}
    </div>
  );

  if (block.layout === "split") {
    return (
      <Section background={block.background}>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading align="left" dark={dark} heading={block.heading} />
          {cards}
        </div>
      </Section>
    );
  }

  return (
    <Section background={block.background} heading={block.heading}>
      {cards}
    </Section>
  );
}
