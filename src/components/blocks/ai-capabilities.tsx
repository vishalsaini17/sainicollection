import Link from "next/link";
import { getCollection } from "@/lib/cms";
import { Icon } from "../icons";
import { CheckList, Chip, IconBadge } from "../ui";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Cards for every entry in Content → AI Capabilities. */
export async function AiCapabilitiesBlock({ block }: { block: BlockOf<"aiCapabilities"> }) {
  const capabilities = await getCollection("ai-capabilities");
  const dark = block.background === "dark";
  const cardLink = block.link?.href;

  return (
    <Section background={block.background} heading={block.heading} link={block.link} id={block.anchor}>
      {block.display === "detailed" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {capabilities.map((c, i) => (
            <article
              key={c.id}
              className="grid gap-6 rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-brand-900/5 sm:grid-cols-[auto_1fr]"
            >
              <div className="flex items-start gap-4 sm:flex-col">
                <IconBadge name={c.icon} />
                <span className="font-mono text-xs font-bold text-ink-300">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-500">{c.summary}</p>
                <CheckList items={c.outcomes} className="mt-5 text-ink-700" />
                {c.stack && c.stack.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                    {c.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => {
            const body = (
              <>
                <IconBadge name={c.icon} dark={dark} />
                <h3 className={`mt-6 text-lg font-bold ${dark ? "text-white" : ""}`}>{c.title}</h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${dark ? "text-ink-400" : "text-ink-500"}`}>{c.summary}</p>
                {cardLink && (
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 group-hover:text-signal">
                    Learn more
                    <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </>
            );
            const card = `group block rounded-2xl border p-7 transition-all hover:-translate-y-1 ${
              dark
                ? "border-white/10 bg-ink-800/60 hover:border-brand-500/60 hover:bg-ink-800"
                : "border-line bg-white hover:shadow-xl hover:shadow-brand-900/5"
            }`;
            return cardLink ? (
              <Link key={c.id} href={cardLink} className={card}>
                {body}
              </Link>
            ) : (
              <div key={c.id} className={card}>
                {body}
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}
