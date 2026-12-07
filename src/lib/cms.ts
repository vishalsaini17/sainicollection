import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload, type CollectionSlug, type GlobalSlug } from "payload";
import type { Config } from "@/payload-types";
import { builtInPages, type NavLink } from "./site";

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

/** Build page metadata from a page global's SEO group, falling back to site defaults. */
export async function pageMetadata(slug: GlobalSlug, fallbackTitle?: string) {
  const [page, site] = await Promise.all([getGlobal(slug), getGlobal("site-settings")]);
  const seo = (page as { seo?: { title?: string | null; description?: string | null } }).seo;
  return {
    title: seo?.title || fallbackTitle,
    description: seo?.description || site.description || undefined,
  };
}

/** One page from the Pages collection by its URL slug, or null. */
export async function getPage(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "media");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  });
  return docs[0] ?? null;
}

/** Slugs of all pages in the Pages collection (for prerendering). */
export async function getPageSlugs() {
  "use cache";
  cacheLife("max");
  cacheTag("pages");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    pagination: false,
    select: { slug: true },
  });
  return docs.map((d) => d.slug);
}

type MenuSettings = {
  showInNavbar?: boolean | null;
  showInFooter?: boolean | null;
  label?: string | null;
  order?: number | null;
  badge?: string | null;
};

/**
 * Navbar and footer links, built from each page's "Menu" settings in the
 * admin: the built-in pages plus every page in the Pages collection.
 */
export async function getNavigation(): Promise<{ navbar: NavLink[]; footer: NavLink[] }> {
  "use cache";
  cacheLife("max");
  cacheTag("pages", ...builtInPages.map((p) => p.slug));
  const payload = await getPayload({ config });

  const [globals, { docs: pages }] = await Promise.all([
    Promise.all(
      builtInPages.map(async (p) => {
        const doc = await payload.findGlobal({ slug: p.slug, depth: 0 });
        return { href: p.href, title: p.title, menu: doc.navigation as MenuSettings | undefined };
      }),
    ),
    payload.find({
      collection: "pages",
      depth: 0,
      pagination: false,
      select: { title: true, slug: true, navigation: true },
    }),
  ]);

  const entries = [
    ...globals,
    ...pages.map((p) => ({ href: `/${p.slug}`, title: p.title, menu: p.navigation as MenuSettings | undefined })),
  ].sort((a, b) => (a.menu?.order ?? 10) - (b.menu?.order ?? 10));

  const toLink = ({ href, title, menu }: (typeof entries)[number]): NavLink => ({
    href,
    label: menu?.label || title,
    badge: menu?.badge || null,
  });

  return {
    navbar: entries.filter((e) => e.menu?.showInNavbar).map(toLink),
    footer: entries.filter((e) => e.menu?.showInFooter).map(toLink),
  };
}
