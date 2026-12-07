import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { iconField, orderField } from "../fields";
import { revalidateCollection } from "../revalidate";

export const AiCapabilities: CollectionConfig = {
  slug: "ai-capabilities",
  labels: { singular: "AI Capability", plural: "AI Capabilities" },
  defaultSort: "order",
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "icon", "order", "updatedAt"],
    description: "Shown on the Home page, the AI Solutions page and in the footer.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateCollection("ai-capabilities"),
  fields: [
    { name: "title", type: "text", required: true },
    iconField(),
    { name: "summary", type: "textarea", required: true },
    {
      name: "outcomes",
      type: "text",
      hasMany: true,
      admin: { description: "Bullet points with a check mark (press Enter after each)." },
    },
    {
      name: "stack",
      type: "text",
      hasMany: true,
      admin: { description: "Technology chips, e.g. Claude, pgvector." },
    },
    orderField,
  ],
};
