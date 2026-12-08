import type { Field, GroupField, SelectField } from "payload";
import { iconNames } from "@/components/icon-paths";

const HIGHLIGHT_HINT = "Wrap words in *asterisks* to highlight them in brand blue.";

export const iconField = (name = "icon"): SelectField => ({
  name,
  type: "select",
  required: true,
  defaultValue: "sparkles",
  options: iconNames.map((n) => ({ label: n, value: n })),
  admin: { description: "Icon shown next to this item." },
});

/** Eyebrow + title (with *highlight*) + lead paragraph: used by every section header. */
export const headingField = (
  name: string,
  label?: string,
  opts: { lead?: boolean; eyebrow?: boolean; optional?: boolean } = {},
): GroupField => ({
  name,
  label,
  type: "group",
  fields: [
    ...(opts.eyebrow === false
      ? []
      : [{ name: "eyebrow", type: "text" } satisfies Field]),
    {
      name: "title",
      type: "text",
      required: !opts.optional,
      admin: { description: HIGHLIGHT_HINT },
    },
    ...(opts.lead === false
      ? []
      : [{ name: "lead", type: "textarea" } satisfies Field]),
  ],
});

export const linkField = (name: string, label?: string, opts: { optional?: boolean } = {}): GroupField => ({
  name,
  label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", type: "text", required: !opts.optional },
        {
          name: "href",
          type: "text",
          required: !opts.optional,
          admin: { description: "e.g. /contact or #capabilities" },
        },
      ],
    },
  ],
});

/** SEO fields for each page global. Falls back to site defaults when empty. */
export const seoField: GroupField = {
  name: "seo",
  label: "SEO",
  type: "group",
  admin: { position: "sidebar" },
  fields: [
    { name: "title", type: "text", admin: { description: "Browser tab / Google title" } },
    { name: "description", type: "textarea" },
  ],
};

export const orderField: Field = {
  name: "order",
  type: "number",
  defaultValue: 0,
  admin: { position: "sidebar", description: "Lower numbers appear first." },
};

/**
 * "Menu" settings in the sidebar of every page (page globals and the Pages
 * collection): editors decide here whether the page is linked from the
 * navbar and/or the footer, and in what order.
 */
export const navigationField = (
  defaults: { navbar?: boolean; footer?: boolean; order?: number; badge?: string } = {},
): GroupField => ({
  name: "navigation",
  label: "Menu",
  type: "group",
  admin: {
    position: "sidebar",
    description: "Choose where links to this page appear. The page stays live either way.",
  },
  fields: [
    {
      name: "showInNavbar",
      label: "Show in navbar",
      type: "checkbox",
      defaultValue: defaults.navbar ?? false,
    },
    {
      name: "showInFooter",
      label: "Show in footer",
      type: "checkbox",
      defaultValue: defaults.footer ?? false,
    },
    {
      name: "label",
      label: "Menu label",
      type: "text",
      admin: { description: "Leave empty to use the page title." },
    },
    {
      name: "order",
      label: "Menu order",
      type: "number",
      defaultValue: defaults.order ?? 10,
      admin: { description: "Lower numbers appear first." },
    },
    {
      name: "badge",
      type: "text",
      ...(defaults.badge ? { defaultValue: defaults.badge } : {}),
      admin: { description: 'Optional small tag next to the link, e.g. "New".' },
    },
  ],
});
