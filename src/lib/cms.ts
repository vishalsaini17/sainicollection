import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload, type CollectionSlug, type GlobalSlug } from "payload";
import type { Config } from "@/payload-types";
import { type NavLink, pageHref } from "./site";

/**
 * All website reads from Payload go through here.
 *
 * Each function is cached (`'use cache'`) and tagged with its collection or
 * global slug. When an editor saves in the admin, the hooks in
 * src/payload/revalidate.ts expire that tag, so pages stay static and fast
 * but always show the latest published content.
 */

export async function getGlobal<S extends GlobalSlug>(slug: S): Promise<Config["globals"][S]> {
  "use cache";
  cacheLife("max");
  cacheTag(slug);
  const payload = await getPayload({ config });
  return payload.findGlobal({ slug, depth: 1 }) as Promise<Config["globals"][S]>;
}

type Docs<S extends CollectionSlug> = Config["collections"][S][];

export async function getCollection<S extends Exclude<CollectionSlug, "users" | "contact-submissions" | "pages">>(
  slug: S,
  where?: Record<string, unknown>,
): Promise<Docs<S>> {
  "use cache";
  cacheLife("max");
  cacheTag(slug);
  // Related docs (e.g. a project's testimonial) are fetched too: tag those so
  // editing them also refreshes this list.
  if (slug === "projects") cacheTag("testimonials", "media");
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: slug,
    where: where as never,
    sort: "order",
    depth: 1,
    limit: 100,
    pagination: false,
  });
  return result.docs as Docs<S>;
}

/** One page from the Pages collection by its URL slug, or null. */
export async function getPage(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "media", "testimonials");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  });
  return docs[0] ?? null;
}

/** Navbar and footer links, from each page's "Menu" settings in the admin. */
export async function getNavigation(): Promise<{ navbar: NavLink[]; footer: NavLink[] }> {
  "use cache";
  cacheLife("max");
  cacheTag("pages");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    pagination: false,
    sort: "navigation.order",
    select: { title: true, slug: true, navigation: true },
  });

  const toLink = (p: (typeof docs)[number]): NavLink => ({
    href: pageHref(p.slug),
    label: p.navigation?.label || p.title,
    badge: p.navigation?.badge || null,
  });

  return {
    navbar: docs.filter((p) => p.navigation?.showInNavbar).map(toLink),
    footer: docs.filter((p) => p.navigation?.showInFooter).map(toLink),
  };
}
