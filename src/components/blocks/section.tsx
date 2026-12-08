import type { ReactNode } from "react";
import { ButtonLink, type Heading, SectionHeading } from "../ui";
import type { Background } from "./types";

const backgrounds: Record<Background, string> = {
  white: "bg-white",
  muted: "bg-surface",
  dark: "overflow-hidden bg-ink-900",
};

type Link = { label?: string | null; href?: string | null } | null | undefined;

/**
 * The frame every block sits in: background, spacing, container and an
 * optional heading (with an optional button on the right).
 */
export function Section({
  background = "white",
  heading,
  link,
  id,
  narrow = false,
  children,
}: {
  background?: Background | null;
  heading?: Heading | null;
  link?: Link;
  id?: string | null;
  narrow?: boolean;
  children: ReactNode;
}) {
  const bg = background ?? "white";
  const dark = bg === "dark";
  const hasLink = Boolean(link?.label && link?.href);
  const hasHeading = Boolean(heading?.title);

  return (
    <section id={id || undefined} className={`relative scroll-mt-20 py-24 ${backgrounds[bg]}`}>
      {dark && (
        <>
          <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
          <div className="absolute -top-32 right-0 size-96 rounded-full bg-brand-600/30 blur-3xl" />
        </>
      )}
      <div className={`container-page relative ${narrow ? "max-w-3xl" : ""}`}>
        {hasLink ? (
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading dark={dark} align="left" heading={heading} />
            <ButtonLink
              href={link!.href!}
              variant={dark ? "ghost-dark" : "secondary"}
              icon="arrowRight"
              className="self-start lg:self-auto"
            >
              {link!.label}
            </ButtonLink>
          </div>
        ) : (
          <SectionHeading dark={dark} heading={heading} />
        )}
        <div className={hasHeading || hasLink ? "mt-14" : ""}>{children}</div>
      </div>
    </section>
  );
}

/** Tailwind classes for a responsive grid with 2, 3 or 4 columns. */
export const gridColumns = (columns?: string | null) =>
  columns === "2"
    ? "grid gap-5 sm:grid-cols-2"
    : columns === "4"
      ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
