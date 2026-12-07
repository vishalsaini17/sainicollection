import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RenderBlocks } from "@/components/blocks";
import { getGlobal, getPage, getPageSlugs } from "@/lib/cms";

/**
 * Pages created in the admin (Pages collection), served at /their-slug.
 * Built-in routes such as /about have their own folders, which win over this.
 */

type Props = { params: Promise<{ slug: string }> };

// Cache Components needs at least one param; the placeholder renders a 404.
export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [page, site] = await Promise.all([getPage(slug), getGlobal("site-settings")]);
  if (!page) return {};
  return {
    title: page.seo?.title || page.title,
    description: page.seo?.description || site.description || undefined,
  };
}

async function CmsPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  return <RenderBlocks blocks={page.layout ?? []} />;
}

// Reading the slug inside <Suspense> lets a page created after the build
// render on its first visit and then be cached (see the ISR guide).
// Unknown slugs show the 404 page with a noindex tag; with Cache Components
// the HTTP status stays 200 because the shell is already streaming.
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <CmsPage params={params} />
    </Suspense>
  );
}
