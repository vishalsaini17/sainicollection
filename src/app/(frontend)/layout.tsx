import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getGlobal, getNavigation } from "@/lib/cms";
import { fontVariables } from "../fonts";
import "./globals.css";

/*
 * Pages render at request time, not during `next build`, so the build never
 * needs the database. That matters on hosts like Coolify, where the build
 * container can't reach Postgres. CMS reads are still cached in memory
 * (`'use cache'` in src/lib/cms.ts) and refreshed when an editor saves, so
 * pages stay fast.
 */

export async function generateMetadata(): Promise<Metadata> {
  await connection();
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

async function SiteShell({ children }: { children: React.ReactNode }) {
  await connection();
  const [site, { navbar }] = await Promise.all([getGlobal("site-settings"), getNavigation()]);

  return (
    <>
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
    </>
  );
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <Suspense fallback={null}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
