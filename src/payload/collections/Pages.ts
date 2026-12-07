import type { Block, CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { headingField, iconField, navigationField, seoField } from "../fields";
import { revalidateCollection } from "../revalidate";

/** URLs already taken by the built-in pages and the app itself. */
const RESERVED_SLUGS = ["admin", "api", "ai-solutions", "services", "work", "about", "contact"];

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// ── Sections an editor can stack to build a page ──────────────────────────

const HeroBlock: Block = {
  slug: "hero",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    { name: "eyebrow", type: "text" },
    {
      name: "title",
      type: "text",
      required: true,
      admin: { description: "Wrap words in *asterisks* to highlight them in brand blue." },
    },
    { name: "lead", type: "textarea" },
  ],
};

const ContentBlock: Block = {
  slug: "content",
  labels: { singular: "Text content", plural: "Text content" },
  fields: [
    {
      name: "body",
      type: "richText",
      required: true,
      admin: { description: "Headings, paragraphs, lists and links, e.g. for Terms & Conditions." },
    },
  ],
};

const FeaturesBlock: Block = {
  slug: "features",
  labels: { singular: "Feature cards", plural: "Feature cards" },
  fields: [
    headingField("heading", "Section heading"),
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [iconField(), { name: "title", type: "text", required: true }, { name: "body", type: "textarea" }],
    },
  ],
};

const CtaBlock: Block = {
  slug: "cta",
  labels: { singular: "Call-to-action banner", plural: "Call-to-action banners" },
  fields: [
    {
      type: "row",
      fields: [
        { name: "title", type: "text" },
        { name: "lead", type: "textarea" },
      ],
    },
  ],
  admin: { disableBlockName: true },
};

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    group: "Pages",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "navigation.showInNavbar", "navigation.showInFooter", "updatedAt"],
    description:
      "Extra pages built from sections, e.g. Terms & Conditions. Each one is live at /its-slug; use the Menu settings to show it in the navbar or footer.",
    preview: (doc) => (doc?.slug ? `/${doc.slug}` : null),
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateCollection("pages"),
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      label: "URL slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description: "The page's address: /terms-and-conditions. Filled from the title if left empty.",
      },
      hooks: {
        beforeValidate: [({ value, data }) => slugify(String(value || data?.title || ""))],
      },
      validate: (value: string | null | undefined) => {
        if (!value) return "Enter a URL slug or a title.";
        if (RESERVED_SLUGS.includes(value)) return `"/${value}" is already used by a built-in page.`;
        return true;
      },
    },
    navigationField(),
    seoField,
    {
      name: "layout",
      label: "Page sections",
      type: "blocks",
      minRows: 1,
      blocks: [HeroBlock, ContentBlock, FeaturesBlock, CtaBlock],
    },
  ],
};
