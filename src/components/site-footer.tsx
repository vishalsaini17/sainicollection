import Link from "next/link";
import { getCollection, getGlobal, getNavigation } from "@/lib/cms";
import { Icon } from "./icons";
import { Logo } from "./logo";
import { telHref } from "./ui";

export async function SiteFooter() {
  const [site, capabilities, services, { footer }] = await Promise.all([
    getGlobal("site-settings"),
    getCollection("ai-capabilities"),
    getCollection("services"),
    getNavigation(),
  ]);

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo dark name={site.name} />
          {site.footerBlurb && (
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">{site.footerBlurb}</p>
          )}
        </div>

        <FooterColumn title="AI Solutions">
          {capabilities.slice(0, 4).map((c) => (
            <FooterLink key={c.id} href="/ai-solutions">
              {c.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {services.slice(0, 4).map((s) => (
            <FooterLink key={s.id} href="/services">
              {s.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Connect">
          <li>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-white">
              <Icon name="mail" className="size-4 text-brand-400" />
              {site.email}
            </a>
          </li>
          <li>
            <a href={telHref(site.phone)} className="flex items-center gap-2.5 hover:text-white">
              <Icon name="phone" className="size-4 text-brand-400" />
              {site.phone}
            </a>
          </li>
          {site.location && (
            <li className="flex items-center gap-2.5 font-semibold uppercase tracking-wide text-brand-400">
              <Icon name="mapPin" className="size-4" />
              {site.location}
            </li>
          )}
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          {/* Pages with "Show in footer" ticked in their Menu settings */}
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {footer.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
