import type { GlobalSlug } from "payload";

/**
 * The built-in pages: their routes are part of the code, their content and
 * menu settings (navbar/footer, label, order) are edited in Payload.
 * Extra pages created in the Pages collection are added to the menus too.
 */
export const builtInPages = [
  { slug: "home-page", href: "/", title: "Home" },
  { slug: "ai-solutions-page", href: "/ai-solutions", title: "AI Solutions" },
  { slug: "services-page", href: "/services", title: "Services" },
  { slug: "work-page", href: "/work", title: "Work" },
  { slug: "about-page", href: "/about", title: "About" },
  { slug: "contact-page", href: "/contact", title: "Contact" },
] as const satisfies readonly { slug: GlobalSlug; href: string; title: string }[];

export type NavLink = { href: string; label: string; badge?: string | null };
