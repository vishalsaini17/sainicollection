import type { GlobalConfig } from "payload";
import { anyone, authenticated } from "../access";
import { revalidateGlobal } from "../revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site Settings",
  admin: { group: "Settings" },
  access: { read: anyone, update: authenticated },
  hooks: revalidateGlobal("site-settings"),
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Company",
          fields: [
            { name: "name", type: "text", required: true },
            { name: "tagline", type: "text" },
            {
              name: "description",
              type: "textarea",
              admin: { description: "Default SEO description for pages without their own." },
            },
            { name: "footerBlurb", type: "textarea" },
          ],
        },
        {
          label: "Contact details",
          fields: [
            {
              type: "row",
              fields: [
                { name: "email", type: "email", required: true },
                {
                  name: "phone",
                  type: "text",
                  required: true,
                  admin: { description: "Shown as written; the call link uses digits only." },
                },
              ],
            },
            { name: "location", type: "text" },
            { name: "hours", type: "text", label: "Business hours" },
          ],
        },
        {
          label: "Shared sections",
          fields: [
            {
              name: "techMarquee",
              type: "text",
              hasMany: true,
              admin: { description: "Technology names in the scrolling strip on the Home page." },
            },
            {
              name: "ctaBanner",
              label: "Default call-to-action banner",
              type: "group",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "lead", type: "textarea" },
                {
                  type: "row",
                  fields: [
                    { name: "primaryLabel", type: "text", defaultValue: "Book a free consultation" },
                    { name: "secondaryLabel", type: "text", defaultValue: "Explore AI solutions" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
