import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { getGlobal, getPage } from "@/lib/cms";
import { HOME_SLUG } from "@/lib/site";
import { RenderBlocks } from "./blocks";

/**
 * Every website page comes from the Pages collection and is drawn by these
 * two helpers. Rendering happens at request time (`connection()`), so
 * `next build` never needs the database; CMS reads are cached in memory.
 */

export async function cmsPageMetadata(slug: string): Promise<Metadata> {
  await connection();
  const [page, site] = await Promise.all([getPage(slug), getGlobal("site-settings")]);
  if (!page) return {};
  // The home page falls back to the site's default title from the layout.
  const title = page.seo?.title || (slug === HOME_SLUG ? undefined : page.title);
  return {
    ...(title ? { title } : {}),
    description: page.seo?.description || site.description || undefined,
  };
}

async function PageContent({ slug }: { slug: string }) {
  await connection();
  const page = await getPage(slug);
  if (!page) notFound();
  return <RenderBlocks blocks={page.layout ?? []} />;
}

/** Unknown slugs show the 404 page (HTTP 200 + noindex while streaming). */
export function CmsPage({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <PageContent slug={slug} />
    </Suspense>
  );
}
