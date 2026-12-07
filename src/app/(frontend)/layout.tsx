import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getGlobal, getNavigation } from "@/lib/cms";
import { fontVariables } from "../fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getGlobal("site-settings");
  return {
    title: {
      default: `${site.name}: ${site.tagline ?? "AI Solutions & Software Services"}`,
      template: `%s | ${site.name}`,
    },
    description: site.description ?? undefined,
    icons: { icon: "/icon.svg" },
  };
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [site, { navbar }] = await Promise.all([getGlobal("site-settings"), getNavigation()]);

  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <SiteHeader siteName={site.name} links={navbar} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
