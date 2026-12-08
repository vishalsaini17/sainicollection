import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { getGlobal } from "@/lib/cms";
import { Icon, type IconName } from "./icons";

/** Shape of the CMS "heading" group (see src/payload/fields.ts). */
export type Heading = {
  eyebrow?: string | null;
  title?: string | null;
  lead?: string | null;
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost-dark";
  icon?: IconName;
  className?: string;
};

const variants = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700",
  secondary:
    "border border-line bg-white text-ink-900 hover:border-brand-200 hover:text-brand-700",
  light: "bg-white text-brand-700 hover:bg-brand-50",
  "ghost-dark":
    "border border-white/20 text-white hover:border-white/50 hover:bg-white/5",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
      {icon && (
        <Icon
          name={icon}
          className="size-4 transition-transform group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}

/**
 * Renders CMS text where *words in asterisks* are highlighted in brand blue.
 * e.g. "We Build *AI Solutions* That Grow" → We Build <accent>AI Solutions</accent> That Grow
 */
export function Highlight({ text, dark = false }: { text?: string | null; dark?: boolean }) {
  if (!text) return null;
  const parts = text.split(/\*(.+?)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={dark ? "text-brand-400" : "text-brand-600"}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Splits a textarea into paragraphs on blank lines. */
export function Paragraphs({ text, className }: { text?: string | null; className?: string }) {
  if (!text) return null;
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            {p.trim()}
          </p>
        ))}
    </>
  );
}

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${
        dark
          ? "border border-white/10 bg-white/5 text-signal-soft"
          : "border border-brand-100 bg-brand-50 text-brand-700"
      }`}
    >
      <span
        className={`size-1.5 rounded-full animate-pulse-dot ${dark ? "bg-signal" : "bg-brand-600"}`}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  heading,
  align = "center",
  dark = false,
}: {
  heading?: Heading | null;
  align?: "center" | "left";
  dark?: boolean;
}) {
  if (!heading?.title) return null;
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      {heading.eyebrow && <Eyebrow dark={dark}>{heading.eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 text-3xl font-extrabold sm:text-4xl ${dark ? "text-white" : ""}`}
      >
        <Highlight text={heading.title} dark={dark} />
      </h2>
      {heading.lead && (
        <p
          className={`mt-4 text-base leading-relaxed ${dark ? "text-ink-300" : "text-ink-500"}`}
        >
          {heading.lead}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  heading,
  children,
}: {
  heading?: Heading | null;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="container-page relative py-20 text-center sm:py-28">
        {heading?.eyebrow && <Eyebrow>{heading.eyebrow}</Eyebrow>}
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-6xl">
          <Highlight text={heading?.title} />
        </h1>
        {heading?.lead && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
            {heading.lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function IconBadge({
  name,
  dark = false,
}: {
  name?: IconName | null;
  dark?: boolean;
}) {
  return (
    <span
      className={`grid size-11 place-items-center rounded-xl ${
        dark
          ? "bg-brand-600/15 text-signal ring-1 ring-white/10"
          : "bg-brand-50 text-brand-600 ring-1 ring-brand-100"
      }`}
    >
      <Icon name={name ?? "sparkles"} className="size-5" />
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-brand-50 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700">
      {children}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-600">
      {children}
    </span>
  );
}

/**
 * Blue call-to-action banner. Text comes from Site Settings; a page can
 * override title/lead through its own "cta" group.
 */
export async function CtaBanner({
  override,
}: {
  override?: { title?: string | null; lead?: string | null } | null;
}) {
  const { ctaBanner } = await getGlobal("site-settings");
  const title = override?.title || ctaBanner?.title;
  const lead = override?.lead || ctaBanner?.lead;

  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-14 text-center sm:px-16">
        <div className="absolute inset-0 bg-grid-dark opacity-60" />
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-signal/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 size-72 rounded-full bg-brand-900/60 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
            {title}
          </h2>
          {lead && <p className="mx-auto mt-4 max-w-xl text-brand-100">{lead}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light" icon="arrowRight">
              {ctaBanner?.primaryLabel || "Book a free consultation"}
            </ButtonLink>
            <ButtonLink href="/ai-solutions" variant="ghost-dark">
              {ctaBanner?.secondaryLabel || "Explore AI solutions"}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Big number with a small label underneath (hero stats, story stats). */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink-500">{label}</dt>
      <dd className="font-display text-3xl font-extrabold text-brand-600">{value}</dd>
    </div>
  );
}

/** Ticked list (outcomes, deliverables, plan features). */
export function CheckList({
  items,
  className = "",
  iconClassName = "text-brand-600",
}: {
  items?: string[] | null;
  className?: string;
  iconClassName?: string;
}) {
  if (!items?.length) return null;
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm">
          <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${iconClassName}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** List with small coloured dots (use cases, tech names, diagram columns). */
export function DotList({
  items,
  dark = false,
  className = "",
}: {
  items?: string[] | null;
  dark?: boolean;
  className?: string;
}) {
  if (!items?.length) return null;
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-center gap-2.5 text-sm ${dark ? "text-ink-300" : "text-ink-600"}`}>
          <span className={`size-1.5 shrink-0 rounded-full ${dark ? "bg-signal" : "bg-brand-500"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Makes "+91 78383 07318" into "tel:+917838307318". */
export const telHref = (phone?: string | null) =>
  phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined;
