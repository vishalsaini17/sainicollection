import type { Metadata } from "next";
import { CmsPage, cmsPageMetadata } from "@/components/cms-page";
import { HOME_SLUG } from "@/lib/site";

/** Home page: the page with slug "home" in Pages. */
export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata(HOME_SLUG);
}

export default function HomePage() {
  return <CmsPage slug={HOME_SLUG} />;
}
