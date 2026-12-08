import type { BlockOf } from "./types";

/** Endless scrolling strip of words, e.g. technology names. */
export function LogoStripBlock({ block }: { block: BlockOf<"logoStrip"> }) {
  const items = block.items ?? [];
  if (!items.length) return null;
  return (
    <div className="border-y border-line bg-surface py-5" aria-label="Technologies we work with">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 font-display text-lg font-bold text-ink-400">
          {[...items, ...items].map((t, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-12">
              {t}
              <span className="size-1.5 rounded-full bg-brand-300" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
