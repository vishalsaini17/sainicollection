import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import {
  ButtonLink,
  Chip,
  CtaBanner,
  IconBadge,
  PageHero,
  SectionHeading,
} from "@/components/ui";
import { getCollection, getGlobal, pageMetadata } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("ai-solutions-page", "AI Solutions");
}

export default async function AiSolutionsPage() {
  const [page, capabilities] = await Promise.all([
    getGlobal("ai-solutions-page"),
    getCollection("ai-capabilities"),
  ]);

  return (
    <>
      <PageHero heading={page.hero}>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={page.primaryCta.href} icon="arrowRight">
            {page.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={page.secondaryCta.href} variant="secondary">
            {page.secondaryCta.label}
          </ButtonLink>
        </div>
      </PageHero>

      {/* ───────── Capabilities ───────── */}
      <section id="capabilities" className="container-page scroll-mt-20 py-24">
        <SectionHeading heading={page.capabilitiesSection} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {capabilities.map((c, i) => (
            <article
              key={c.id}
              className="group grid gap-6 rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-brand-900/5 sm:grid-cols-[auto_1fr]"
            >
              <div className="flex items-start gap-4 sm:flex-col">
                <IconBadge name={c.icon} />
                <span className="font-mono text-xs font-bold text-ink-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-500">{c.summary}</p>
                {c.outcomes && c.outcomes.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {c.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        {o}
                      </li>
                    ))}
                  </ul>
                )}
                {c.stack && c.stack.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                    {c.stack.map((s) => <Chip key={s}>{s}</Chip>)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── Architecture (dark) ───────── */}
      <section className="relative overflow-hidden bg-ink-900 py-24">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="container-page relative">
          <SectionHeading dark heading={page.architectureSection} />

          <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            <ArchColumn title="Your data" items={page.dataSources ?? []} />
            <Connector />
            <div className="relative rounded-2xl border border-brand-500/50 bg-brand-600/10 p-6 shadow-[0_0_60px_-15px] shadow-brand-500/60">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
                <Icon name="cpu" className="size-4" /> AI core
              </p>
              <div className="mt-5 grid gap-3">
                {page.coreLayers?.map((l) => (
                  <div key={l.id} className="rounded-lg border border-white/10 bg-ink-900/70 px-4 py-3">
                    <p className="text-sm font-semibold text-white">{l.title}</p>
                    {l.detail && <p className="text-xs text-ink-400">{l.detail}</p>}
                  </div>
                ))}
              </div>
            </div>
            <Connector />
            <ArchColumn title="Where it shows up" items={page.channels ?? []} />
          </div>
        </div>
      </section>

      {/* ───────── Industries ───────── */}
      <section className="container-page py-24">
        <SectionHeading heading={page.industriesSection} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.industries?.map((ind) => (
            <div key={ind.id} className="rounded-2xl border border-line bg-surface/60 p-7">
              <div className="flex items-center gap-3">
                <IconBadge name={ind.icon} />
                <h3 className="text-lg font-bold">{ind.name}</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {ind.uses?.map((u) => (
                  <li key={u} className="flex items-center gap-2.5 text-sm text-ink-600">
                    <span className="size-1.5 rounded-full bg-brand-500" />
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Guardrails ───────── */}
      <section className="bg-surface py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading align="left" heading={page.guardrailsSection} />
          <div className="grid gap-5 sm:grid-cols-2">
            {page.guardrails?.map((g) => (
              <div key={g.id} className="rounded-2xl border border-line bg-white p-6">
                <IconBadge name={g.icon} />
                <h3 className="mt-5 font-bold">{g.title}</h3>
                {g.body && <p className="mt-2 text-sm leading-relaxed text-ink-500">{g.body}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Engagement models ───────── */}
      <section className="container-page py-24">
        <SectionHeading heading={page.engagementSection} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {page.engagements?.map((e) => (
            <div
              key={e.id}
              className={`relative flex flex-col rounded-3xl p-8 ${
                e.featured
                  ? "bg-brand-600 text-white shadow-2xl shadow-brand-600/30"
                  : "border border-line bg-white"
              }`}
            >
              {e.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-signal px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900">
                  Most popular
                </span>
              )}
              {e.duration && (
                <p className={`font-mono text-xs uppercase tracking-widest ${e.featured ? "text-brand-100" : "text-brand-600"}`}>
                  {e.duration}
                </p>
              )}
              <h3 className={`mt-2 text-2xl font-extrabold ${e.featured ? "text-white" : ""}`}>{e.name}</h3>
              {e.body && (
                <p className={`mt-3 text-sm leading-relaxed ${e.featured ? "text-brand-50" : "text-ink-500"}`}>{e.body}</p>
              )}
              <ul className="mt-6 flex-1 space-y-3">
                {e.points?.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm">
                    <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${e.featured ? "text-signal-soft" : "text-brand-600"}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/contact" variant={e.featured ? "light" : "secondary"} className="mt-8">
                Get a quote
              </ButtonLink>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="bg-surface py-24">
          <div className="container-page max-w-3xl">
            <SectionHeading heading={page.faqSection} />
            <div className="mt-12 space-y-3">
              {page.faqs.map((f) => (
                <details
                  key={f.id}
                  className="group rounded-2xl border border-line bg-white px-6 py-5 open:shadow-lg open:shadow-brand-900/5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Icon name="plus" className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-500">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner override={page.cta} />
    </>
  );
}

function ArchColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-6">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-400">{title}</p>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-2.5 text-sm text-ink-300">
            <span className="size-1.5 rounded-full bg-signal" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Connector() {
  return (
    <div className="flex items-center justify-center text-brand-400" aria-hidden="true">
      <Icon name="arrowRight" className="size-6 rotate-90 lg:rotate-0" />
    </div>
  );
}
