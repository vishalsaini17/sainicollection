import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { pageBlocks } from "../blocks";
import { navigationField, seoField } from "../fields";
import { revalidateCollection } from "../revalidate";
import { pageHref } from "@/lib/site";

/** URLs used by the app itself. */
const RESERVED_SLUGS = ["admin", "api"];

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    group: "Pages",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "navigation.showInNavbar", "navigation.showInFooter", "updatedAt"],
    description:
      'Every page on the website. A page is live at /its-slug (the page with slug "home" is the home page). Use the Menu settings to show it in the navbar or footer.',
    preview: (doc) => (typeof doc?.slug === "string" ? pageHref(doc.slug) : null),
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
        description:
          'The page address, e.g. /terms-and-conditions. Use "home" for the home page. Filled from the title if left empty.',
      },
      hooks: {
        beforeValidate: [({ value, data }) => slugify(String(value || data?.title || ""))],
      },
      validate: (value: string | null | undefined) => {
        if (!value) return "Enter a URL slug or a title.";
        if (RESERVED_SLUGS.includes(value)) return `"/${value}" is reserved by the app.`;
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
      blocks: pageBlocks,
    },
  ],
};
