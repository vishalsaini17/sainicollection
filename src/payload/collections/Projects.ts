import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { iconField, orderField } from "../fields";
import { revalidateCollection } from "../revalidate";

const isCaseStudy = (_: unknown, sibling: { type?: string }) => sibling?.type === "case-study";
const isBlueprint = (_: unknown, sibling: { type?: string }) => sibling?.type === "blueprint";

export const Projects: CollectionConfig = {
  slug: "projects",
  defaultSort: "order",
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "type", "client", "order"],
    description:
      "Case studies are real client projects. Blueprints are example AI solutions you can build.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateCollection("projects"),
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "type",
      type: "radio",
      required: true,
      defaultValue: "case-study",
      options: [
        { label: "Case study (client project)", value: "case-study" },
        { label: "AI blueprint (example solution)", value: "blueprint" },
      ],
    },

    // ── Case study ──
    {
      type: "row",
      admin: { condition: isCaseStudy },
      fields: [
        { name: "client", type: "text" },
        { name: "industry", type: "text" },
      ],
    },
    {
      name: "statusLabel",
      type: "text",
      defaultValue: "Live project",
      admin: { condition: isCaseStudy },
    },
    { name: "summary", type: "textarea", admin: { condition: isCaseStudy } },
    {
      name: "details",
      type: "array",
      admin: { condition: isCaseStudy, description: "Short facts, e.g. Scope, Stack, Next step." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "value", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: {
        condition: isCaseStudy,
        description: "Optional screenshot. Without one, a styled dashboard illustration is shown.",
      },
    },
    {
      name: "testimonial",
      type: "relationship",
      relationTo: "testimonials",
      admin: { condition: isCaseStudy },
    },

    // ── Blueprint ──
    { ...iconField(), admin: { condition: isBlueprint } },
    { name: "problem", type: "textarea", admin: { condition: isBlueprint } },
    { name: "solution", type: "textarea", admin: { condition: isBlueprint } },

    { name: "tags", type: "text", hasMany: true },
    orderField,
  ],
};
