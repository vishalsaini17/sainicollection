import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "../access";
import { iconField, orderField } from "../fields";
import { revalidateCollection } from "../revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  defaultSort: "order",
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "icon", "order", "updatedAt"],
    description: "Software services shown on the Home and Services pages.",
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateCollection("services"),
  fields: [
    { name: "title", type: "text", required: true },
    iconField(),
    { name: "summary", type: "textarea", required: true },
    { name: "tags", type: "text", hasMany: true },
    {
      name: "deliverables",
      type: "text",
      hasMany: true,
      admin: { description: "Shown as a checklist on the Services page." },
    },
    orderField,
  ],
};
