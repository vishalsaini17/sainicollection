"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavLink } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

/** Navbar links come from each page's "Menu" settings in Payload. */
export function SiteHeader({ siteName, links }: { siteName: string; links: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // On mobile the "Get Started" button is hidden, so Contact joins the list.
  const mobileLinks = links.some((l) => l.href === "/contact")
    ? links
    : [...links, { href: "/contact", label: "Contact" }];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || open
          ? "border-b border-line bg-white/85 backdrop-blur-lg"
          : "border-b border-transparent bg-white/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo name={siteName} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-brand-600"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              {item.label}
              {item.badge && (
                <span className="ml-1.5 rounded bg-signal/15 px-1 py-0.5 font-mono text-[9px] font-bold uppercase text-cyan-700">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-colors hover:bg-brand-700 sm:inline-flex"
          >
            Get Started
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-lg text-ink-700 hover:bg-surface md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="container-page flex flex-col gap-1 border-t border-line pb-5 pt-3 md:hidden"
        >
          {mobileLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive(item.href)
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink-700 hover:bg-surface"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
