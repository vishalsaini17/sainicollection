import type { Metadata } from "next";
import Link from "next/link";
import { AiConsole } from "@/components/ai-console";
import { MissionCard } from "@/components/mission-card";
import { Icon } from "@/components/icons";
import {
  ButtonLink,
  CtaBanner,
  Eyebrow,
  Highlight,
  IconBadge,
  Paragraphs,
  SectionHeading,
  Tag,
} from "@/components/ui";
import { getCollection, getGlobal, pageMetadata } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("home-page");
}

export default async function Home() {
  const [page, about, site, capabilities, services, testimonials] = await Promise.all([
    getGlobal("home-page"),
    getGlobal("about-page"),
    getGlobal("site-settings"),
    getCollection("ai-capabilities"),
    getCollection("services"),
    getCollection("testimonials", { featured: { equals: true } }),
  ]);
  const marquee = site.techMarquee ?? [];
  const steps = page.processSteps ?? [];
  const testimonial = testimonials[0];

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_70%_30%,black_20%,transparent_70%)]" />
        <div className="container-page relative grid items-center gap-16 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-28">
          <div>
            {page.hero.eyebrow && <Eyebrow>{page.hero.eyebrow}</Eyebrow>}
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl">
              <Highlight text={page.hero.title} />
            </h1>
            {page.hero.lead && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">{page.hero.lead}</p>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={page.primaryCta.href} icon="arrowRight">
                {page.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={page.secondaryCta.href} variant="secondary">
                {page.secondaryCta.label}
              </ButtonLink>
            </div>

            {page.stats && page.stats.length > 0 && (
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
                {page.stats.map((s) => (
                  <Stat key={s.id} value={s.value} label={s.label} />
                ))}
              </dl>
            )}
          </div>

          <div className="lg:pl-6">
            <AiConsole badge={page.badge} />
          </div>
        </div>
      </section>

      {/* ───────── Tech marquee ───────── */}
      {marquee.length > 0 && (
        <div className="border-y border-line bg-surface py-5" aria-label="Technologies we work with">
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="flex w-max animate-marquee gap-12 font-display text-lg font-bold text-ink-400">
              {[...marquee, ...marquee].map((t, i) => (
                <li key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-12">
                  {t}
                  <span className="size-1.5 rounded-full bg-brand-300" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ───────── AI capabilities (dark) ───────── */}
      <section className="relative overflow-hidden bg-ink-900 py-24">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-32 right-0 size-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="container-page relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading dark align="left" heading={page.aiSection} />
            <ButtonLink href="/ai-solutions" variant="ghost-dark" icon="arrowRight" className="self-start lg:self-auto">
              See all capabilities
            </ButtonLink>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <Link
                key={c.id}
                href="/ai-solutions"
                className="group rounded-2xl border border-white/10 bg-ink-800/60 p-7 transition-all hover:-translate-y-1 hover:border-brand-500/60 hover:bg-ink-800"
              >
                <IconBadge name={c.icon} dark />
                <h3 className="mt-6 text-lg font-bold text-white">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-400">{c.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 group-hover:text-signal">
                  Learn more
                  <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="container-page py-24">
        <SectionHeading heading={page.servicesSection} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                  {s.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/services" variant="secondary" icon="arrowRight">
            View all services
          </ButtonLink>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      {steps.length > 0 && (
        <section className="bg-surface py-24">
          <div className="container-page">
            <SectionHeading heading={page.processSection} />
            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((p, i) => (
                <li key={p.id} className="relative rounded-2xl border border-line bg-white p-7">
                  <span className="font-mono text-sm font-bold text-brand-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                  {p.body && <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.body}</p>}
                  {i < steps.length - 1 && (
                    <Icon name="arrowRight" className="absolute -right-4 top-1/2 z-10 hidden size-6 -translate-y-1/2 rounded-full bg-white p-1 text-brand-400 ring-1 ring-line lg:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ───────── About teaser (content from the About page) ───────── */}
      <section className="container-page grid gap-6 py-24 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-9 shadow-sm">
          <h2 className="text-2xl font-extrabold italic text-brand-600">{about.journey.title}</h2>
          <div className="mt-4 space-y-4">
            <Paragraphs text={about.journey.body?.split(/\n\s*\n/)[0]} className="leading-relaxed text-ink-500" />
          </div>
          {about.journey.stats && about.journey.stats.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
              {about.journey.stats.slice(0, 2).map((s) => (
                <Stat key={s.id} value={s.value} label={s.label} />
              ))}
            </dl>
          )}
          <Link href="/about" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800">
            More about us <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>

        <MissionCard mission={about.mission} />
      </section>

      {/* ───────── Testimonial ───────── */}
      {testimonial && (
        <section className="bg-surface py-24">
          <div className="container-page">
            <SectionHeading heading={page.testimonialsSection} />
            <figure className="mx-auto mt-12 max-w-3xl rounded-3xl border border-line bg-white p-9 shadow-xl shadow-brand-900/5 sm:p-12">
              <div className="flex gap-1 text-amber-400" aria-label={`Rated ${testimonial.rating ?? 5} out of 5`}>
                {Array.from({ length: testimonial.rating ?? 5 }).map((_, i) => (
                  <Icon key={i} name="star" className="size-5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 text-xl italic leading-relaxed text-ink-700">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 font-display text-lg font-bold text-brand-600">
                  {testimonial.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-ink-900">{testimonial.name}</span>
                  {testimonial.role && <span className="block text-sm text-ink-500">{testimonial.role}</span>}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <CtaBanner override={page.cta} />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink-500">
        {label}
      </dt>
      <dd className="font-display text-3xl font-extrabold text-brand-600">{value}</dd>
    </div>
  );
}
