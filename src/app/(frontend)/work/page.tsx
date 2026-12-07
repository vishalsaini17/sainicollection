import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { Chip, CtaBanner, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { getCollection, getGlobal, pageMetadata } from "@/lib/cms";
import type { Media, Project, Testimonial } from "@/payload-types";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("work-page", "Work");
}

export default async function WorkPage() {
  const [page, projects] = await Promise.all([getGlobal("work-page"), getCollection("projects")]);
  const caseStudies = projects.filter((p) => p.type === "case-study");
  const blueprints = projects.filter((p) => p.type === "blueprint");

  return (
    <>
      <PageHero heading={page.hero} />

      {caseStudies.length > 0 && (
        <section className="container-page space-y-10 py-24">
          {caseStudies.map((p) => <CaseStudy key={p.id} project={p} />)}
        </section>
      )}

      {blueprints.length > 0 && (
        <section className="bg-surface py-24">
          <div className="container-page">
            <SectionHeading heading={page.blueprintsSection} />
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {blueprints.map((b) => (
                <article key={b.id} className="flex flex-col rounded-3xl border border-line bg-white p-8">
                  <IconBadge name={b.icon} />
                  <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
                  {b.problem && (
                    <>
                      <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-400">Problem</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600">{b.problem}</p>
                    </>
                  )}
                  {b.solution && (
                    <>
                      <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-brand-600">AI solution</p>
                      <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-600">{b.solution}</p>
                    </>
                  )}
                  {b.tags && b.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                      {b.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
            {page.blueprintsFootnote && (
              <p className="mt-10 flex items-center justify-center gap-2 text-sm text-ink-500">
                <Icon name="sparkles" className="size-4 text-brand-600" />
                {page.blueprintsFootnote}
              </p>
            )}
          </div>
        </section>
      )}

      <CtaBanner override={page.cta} />
    </>
  );
}

function CaseStudy({ project: p }: { project: Project }) {
  const testimonial = typeof p.testimonial === "object" ? (p.testimonial as Testimonial | null) : null;
  const image = typeof p.image === "object" ? (p.image as Media | null) : null;

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-900/5 lg:grid-cols-2">
      <div className="p-8 sm:p-12">
        {p.statusLabel && (
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" /> {p.statusLabel}
          </span>
        )}
        <h2 className="mt-5 text-3xl font-extrabold">{p.title}</h2>
        {(p.client || p.industry) && (
          <p className="mt-1 font-medium text-brand-600">
            {[p.client, p.industry].filter(Boolean).join(" · ")}
          </p>
        )}
        {p.summary && <p className="mt-5 leading-relaxed text-ink-500">{p.summary}</p>}
        {p.details && p.details.length > 0 && (
          <dl className="mt-8 grid gap-5 sm:grid-cols-3">
            {p.details.map((d) => (
              <div key={d.id}>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-400">{d.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-ink-800">{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {testimonial && (
          <blockquote className="mt-8 border-l-2 border-brand-600 pl-5 italic text-ink-600">
            &ldquo;{testimonial.quote}&rdquo;
            <footer className="mt-2 text-sm not-italic text-ink-400">
              {testimonial.name}
              {testimonial.role && `, ${testimonial.role}`}
            </footer>
          </blockquote>
        )}
      </div>

      <div className="relative bg-surface p-8 sm:p-12">
        <div className="absolute inset-0 bg-grid" />
        {image?.url ? (
          <Image
            src={image.url}
            alt={image.alt}
            width={image.width ?? 1200}
            height={image.height ?? 800}
            className="relative h-auto w-full rounded-2xl border border-line shadow-lg"
          />
        ) : (
          <DashboardIllustration />
        )}
      </div>
    </div>
  );
}

/** Decorative stand-in used when a case study has no screenshot uploaded. */
function DashboardIllustration() {
  return (
    <div className="relative rounded-2xl border border-line bg-white p-5 shadow-lg" aria-hidden="true">
      <div className="flex items-center justify-between">
        <p className="font-display font-bold">Stock overview</p>
        <span className="rounded-md bg-brand-50 px-2 py-1 font-mono text-[10px] text-brand-700">This month</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[["1,284", "SKUs"], ["96%", "In stock"], ["37", "Reorders"]].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-surface p-3">
            <p className="font-display text-lg font-extrabold text-ink-900">{v}</p>
            <p className="text-[11px] text-ink-500">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-32 items-end gap-2">
        {[40, 65, 52, 78, 60, 88, 72, 95, 70, 84, 66, 90].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${i === 7 ? "bg-brand-600" : "bg-brand-200"}`}
          />
        ))}
      </div>
      <div className="mt-5 space-y-2">
        {[["Brake pads · Ceramic", "Low", "text-amber-600 bg-amber-50"], ["Seat covers · Leather", "OK", "text-emerald-700 bg-emerald-50"], ["LED headlamp H4", "OK", "text-emerald-700 bg-emerald-50"]].map(([n, s, c]) => (
          <div key={n} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs">
            <span className="text-ink-700">{n}</span>
            <span className={`rounded px-2 py-0.5 font-semibold ${c}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
