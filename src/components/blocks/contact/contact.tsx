import { getGlobal } from "@/lib/cms";
import { Icon, type IconName } from "../../icons";
import { Eyebrow, Highlight, telHref } from "../../ui";
import type { BlockOf } from "../types";
import { ContactForm } from "./contact-form";

/** Blue panel with contact details (from Site Settings) beside the enquiry form. */
export async function ContactBlock({ block }: { block: BlockOf<"contact"> }) {
  const site = await getGlobal("site-settings");
  const { heading, panel, form } = block;

  const channels: { icon: IconName; label: string; value?: string | null; href?: string }[] = [
    { icon: "mail", label: "Email us", value: site.email, href: `mailto:${site.email}` },
    { icon: "phone", label: "Call us", value: site.phone, href: telHref(site.phone) },
    { icon: "mapPin", label: "Location", value: site.location },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-96 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page relative py-16 sm:py-24">
        {heading?.title && (
          <div className="mb-14 text-center">
            {heading.eyebrow && <Eyebrow>{heading.eyebrow}</Eyebrow>}
            <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">
              <Highlight text={heading.title} />
            </h1>
          </div>
        )}

        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-2xl shadow-brand-900/10 lg:grid-cols-[1fr_1.4fr]">
          <div className="relative overflow-hidden bg-brand-600 p-8 text-white sm:p-12">
            <div className="absolute -bottom-24 -right-24 size-72 rounded-full bg-signal/25 blur-3xl" />
            <h2 className="relative text-3xl font-extrabold text-white">{panel.title}</h2>
            {panel.lead && <p className="relative mt-3 text-brand-100">{panel.lead}</p>}

            <ul className="relative mt-10 space-y-6">
              {channels
                .filter((c) => c.value)
                .map((c) => (
                  <li key={c.label} className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/15">
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-brand-200">
                        {c.label}
                      </span>
                      {c.href ? (
                        <a href={c.href} className="font-semibold hover:underline">
                          {c.value}
                        </a>
                      ) : (
                        <span className="font-semibold">{c.value}</span>
                      )}
                    </span>
                  </li>
                ))}
            </ul>

            {site.hours && (
              <div className="relative mt-12 border-t border-white/20 pt-8">
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-200">Business hours</p>
                <p className="mt-1 font-semibold">{site.hours}</p>
              </div>
            )}
          </div>

          <div className="p-8 sm:p-12">
            <h2 className="text-2xl font-bold">{form.title}</h2>
            {form.lead && <p className="mb-8 mt-1 text-sm text-ink-500">{form.lead}</p>}
            <ContactForm
              serviceOptions={form.serviceOptions ?? []}
              submitLabel={form.submitLabel || "Submit Proposal"}
              successTitle={form.successTitle || "Message received"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
