import { getCollection } from "@/lib/cms";
import { CheckList, IconBadge, Tag } from "../ui";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** Cards for every entry in Content → Services. */
export async function ServicesBlock({ block }: { block: BlockOf<"services"> }) {
  const services = await getCollection("services");

  return (
    <Section background={block.background} heading={block.heading} link={block.link}>
      {block.display === "detailed" ? (
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.id}
              className="flex flex-col rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-brand-900/5"
            >
              <div className="flex items-start justify-between gap-4">
                <IconBadge name={s.icon} />
                <div className="flex flex-wrap justify-end gap-2">
                  {s.tags?.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-500">{s.summary}</p>
              <CheckList items={s.deliverables} className="mt-6 border-t border-line pt-6 text-ink-700" />
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.id}
              className="flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-brand-900/5"
            >
              <IconBadge name={s.icon} />
              <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500">{s.summary}</p>
              {s.tags && s.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {s.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
