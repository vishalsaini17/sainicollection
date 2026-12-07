import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { orderField } from "../fields";
import { revalidateCollection } from "../revalidate";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  defaultSort: "order",
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "featured", "updatedAt"],
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateCollection("testimonials"),
  fields: [
    { name: "quote", type: "textarea", required: true },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", admin: { description: "e.g. Founder, Company" } },
      ],
    },
    { name: "rating", type: "number", min: 1, max: 5, defaultValue: 5 },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: true,
      admin: { position: "sidebar", description: "Show on the Home page." },
    },
    orderField,
  ],
};
