import type { Metadata } from "next";
import { MissionCard } from "@/components/mission-card";
import { CtaBanner, IconBadge, PageHero, Paragraphs, SectionHeading } from "@/components/ui";
import { getGlobal, pageMetadata } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("about-page", "About");
}

export default async function AboutPage() {
  const page = await getGlobal("about-page");
  const { journey } = page;

  return (
    <>
      <PageHero heading={page.hero} />

      <section className="container-page grid gap-6 py-24 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-9 shadow-sm">
          <h2 className="text-2xl font-extrabold italic text-brand-600">{journey.title}</h2>
          <div className="mt-4 space-y-4">
            <Paragraphs text={journey.body} className="leading-relaxed text-ink-500" />
          </div>
          {journey.stats && journey.stats.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-6">
              {journey.stats.map((s) => (
                <div key={s.id} className="flex flex-col-reverse">
                  <dt className="mt-1 font-mono text-[10px] uppercase tracking-widest text-ink-500">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold text-brand-600">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <MissionCard mission={page.mission} />
      </section>

      {page.values && page.values.length > 0 && (
        <section className="bg-surface py-24">
          <div className="container-page">
            <SectionHeading heading={page.valuesSection} />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.values.map((v) => (
                <div key={v.id} className="rounded-2xl border border-line bg-white p-7">
                  <IconBadge name={v.icon} />
                  <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                  {v.body && <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.body}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.timeline && page.timeline.length > 0 && (
        <section className="container-page py-24">
          <SectionHeading heading={page.storySection} />
          <ol className="relative mx-auto mt-14 max-w-3xl border-l-2 border-brand-100 pl-8">
            {page.timeline.map((t) => (
              <li key={t.id} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] top-1 size-4 rounded-full border-4 border-white bg-brand-600 ring-2 ring-brand-100" />
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-600">{t.label}</p>
                <h3 className="mt-1 text-xl font-bold">{t.title}</h3>
                {t.body && <p className="mt-2 leading-relaxed text-ink-500">{t.body}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <CtaBanner override={page.cta} />
    </>
  );
}
