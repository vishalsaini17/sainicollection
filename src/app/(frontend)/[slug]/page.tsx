import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { CmsPage, cmsPageMetadata } from "@/components/cms-page";
import { HOME_SLUG } from "@/lib/site";

/** Any page from Pages, at /its-slug. */
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return cmsPageMetadata(slug);
}

async function SlugPage({ params }: Props) {
  const { slug } = await params;
  if (slug === HOME_SLUG) permanentRedirect("/");
  return <CmsPage slug={slug} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <SlugPage params={params} />
    </Suspense>
  );
}
