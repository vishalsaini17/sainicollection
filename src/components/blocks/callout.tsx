import { Icon } from "../icons";
import { ButtonLink } from "../ui";
import type { BlockOf } from "./types";

/** Highlighted box with a short message and a button. */
export function CalloutBlock({ block }: { block: BlockOf<"callout"> }) {
  return (
    <section className="container-page pb-24">
      <div className="grid items-center gap-8 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
        <div>
          {block.eyebrow && (
            <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand-600">
              <Icon name="sparkles" className="size-4" /> {block.eyebrow}
            </p>
          )}
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{block.title}</h2>
          {block.body && <p className="mt-3 max-w-2xl text-ink-500">{block.body}</p>}
        </div>
        {block.button?.label && block.button.href && (
          <ButtonLink href={block.button.href} icon="arrowRight">
            {block.button.label}
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
