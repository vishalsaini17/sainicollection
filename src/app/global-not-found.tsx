import type { Metadata } from "next";
import Link from "next/link";
import "./(frontend)/globals.css";

export const metadata: Metadata = {
  title: "Page not found | Saini Collection",
  icons: { icon: "/icon.svg" },
};

/**
 * 404 for URLs that match no route at all (the site and admin have separate
 * root layouts). It deliberately doesn't load the next/font fonts: this file
 * is part of every route, so its fonts would be preloaded on the admin too
 * (browser warning "preloaded but not used"). It falls back to system fonts.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="container-page flex min-h-dvh flex-col items-center justify-center py-24 text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
            Error 404
          </span>
          <h1 className="mt-5 text-5xl font-extrabold">Page not found</h1>
          <p className="mt-4 max-w-md text-ink-500">
            Even our AI couldn&apos;t find this one. The page may have moved or never existed.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/"
              className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Back to home
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink-900 hover:border-brand-200"
            >
              Contact us
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
