import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import {
  ButtonLink,
  CtaBanner,
  IconBadge,
  PageHero,
  SectionHeading,
  Tag,
} from "@/components/ui";
import { getCollection, getGlobal, pageMetadata } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("services-page", "Services");
}

export default async function ServicesPage() {
  const [page, services] = await Promise.all([
    getGlobal("services-page"),
    getCollection("services"),
  ]);
  const callout = page.aiCallout;

  return (
    <>
      <PageHero heading={page.hero} />

      <section className="container-page py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.id}
              className="flex flex-col rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-brand-900/5"
            >
              <div className="flex items-start justify-between gap-4">
                <IconBadge name={s.icon} />
                <div className="flex flex-wrap justify-end gap-2">
                  {s.tags?.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
              <h2 className="mt-6 text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-500">{s.summary}</p>
              {s.deliverables && s.deliverables.length > 0 && (
                <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-ink-700">
                      <Icon name="check" className="size-4 text-brand-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* AI add-on callout */}
      {callout?.title && (
        <section className="container-page pb-24">
          <div className="grid items-center gap-8 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              {callout.eyebrow && (
                <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand-600">
                  <Icon name="sparkles" className="size-4" /> {callout.eyebrow}
                </p>
              )}
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{callout.title}</h2>
              {callout.body && <p className="mt-3 max-w-2xl text-ink-500">{callout.body}</p>}
            </div>
            <ButtonLink href="/ai-solutions" icon="arrowRight">
              {callout.buttonLabel || "Explore AI Solutions"}
            </ButtonLink>
          </div>
        </section>
      )}

      {/* Tech stack (dark) */}
      <section className="relative overflow-hidden bg-ink-900 py-24">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <div className="container-page relative">
          <SectionHeading dark align="left" heading={page.techSection} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.techGroups?.map((g) => (
              <div key={g.id} className="rounded-2xl border border-white/10 bg-ink-800/60 p-7">
                <p className="flex items-center gap-2.5 font-semibold text-brand-400">
                  <Icon name={g.icon} className="size-5" />
                  {g.title}
                </p>
                <ul className="mt-6 space-y-3.5">
                  {g.items?.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-sm text-ink-300">
                      <span className="size-1.5 rounded-full bg-brand-500" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner override={page.cta} />
    </>
  );
}
