import { getCollection } from "@/lib/cms";
import type { Testimonial } from "@/payload-types";
import { Icon } from "../icons";
import { Section } from "./section";
import type { BlockOf } from "./types";

/** One client quote: the one picked in the block, or the first featured one. */
export async function TestimonialsBlock({ block }: { block: BlockOf<"testimonials"> }) {
  const picked = typeof block.testimonial === "object" ? (block.testimonial as Testimonial | null) : null;
  const testimonial = picked ?? (await getCollection("testimonials", { featured: { equals: true } }))[0];
  if (!testimonial) return null;
  const rating = testimonial.rating ?? 5;

  return (
    <Section background={block.background} heading={block.heading}>
      <figure className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-9 shadow-xl shadow-brand-900/5 sm:p-12">
        <div className="flex gap-1 text-amber-400" aria-label={`Rated ${rating} out of 5`}>
          {Array.from({ length: rating }).map((_, i) => (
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
    </Section>
  );
}
