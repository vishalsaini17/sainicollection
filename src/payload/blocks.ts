import type { Block, Field, SelectField, TextField } from "payload";
import { headingField, iconField, linkField } from "./fields";

/**
 * The section library for the Pages collection. Every page on the site is a
 * stack of these blocks; each one has a matching React component in
 * src/components/blocks/. To add a section type: add a Block here, a
 * component there, register it in src/components/blocks/index.tsx, then run
 * `npm run migrate:create` and `npm run generate:types`.
 */

// ── Shared fields ──────────────────────────────────────────────────────────

const heading = (opts: Parameters<typeof headingField>[2] = {}) =>
  headingField("heading", "Section heading", { optional: true, ...opts });

const background = (defaultValue: "white" | "muted" | "dark" = "white"): SelectField => ({
  name: "background",
  type: "select",
  defaultValue,
  required: true,
  options: [
    { label: "White", value: "white" },
    { label: "Light grey", value: "muted" },
    { label: "Dark navy", value: "dark" },
  ],
  admin: { description: "Section background colour." },
});

const columns: SelectField = {
  name: "columns",
  type: "select",
  defaultValue: "3",
  required: true,
  options: ["2", "3", "4"].map((n) => ({ label: `${n} per row`, value: n })),
};

/** Optional button in the section header, e.g. "View all services → /services". */
const sectionLink = linkField("link", "Header button (optional)", { optional: true });

const stats: Field = {
  name: "stats",
  type: "array",
  maxRows: 4,
  fields: [
    {
      type: "row",
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
  ],
};

const textList = (name: string, label?: string): TextField => ({ name, label, type: "text", hasMany: true });

// ── Blocks ─────────────────────────────────────────────────────────────────

const Hero: Block = {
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
    {
      name: "buttons",
      type: "array",
      maxRows: 2,
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true, admin: { description: "e.g. /contact or #capabilities" } },
            {
              name: "style",
              type: "select",
              defaultValue: "primary",
              required: true,
              options: [
                { label: "Primary (blue)", value: "primary" },
                { label: "Secondary (outline)", value: "secondary" },
              ],
            },
          ],
        },
      ],
    },
    stats,
    {
      name: "visual",
      type: "select",
      defaultValue: "none",
      required: true,
      options: [
        { label: "None (centred text)", value: "none" },
        { label: "AI console (text left, console right)", value: "aiConsole" },
      ],
    },
    {
      name: "consoleBadge",
      label: "Floating badge on the AI console",
      type: "group",
      admin: { condition: (_, block) => block?.visual === "aiConsole" },
      fields: [
        {
          type: "row",
          fields: [
            { name: "title", type: "text" },
            { name: "subtitle", type: "text" },
          ],
        },
      ],
    },
  ],
};

const LogoStrip: Block = {
  slug: "logoStrip",
  labels: { singular: "Scrolling text strip", plural: "Scrolling text strips" },
  fields: [
    { ...textList("items", "Items"), required: true, admin: { description: "e.g. technology names. They scroll in a loop." } },
  ],
};

const AiCapabilities: Block = {
  slug: "aiCapabilities",
  labels: { singular: "AI capabilities list", plural: "AI capabilities lists" },
  admin: { group: "From collections" },
  fields: [
    heading(),
    {
      name: "display",
      type: "select",
      defaultValue: "compact",
      required: true,
      options: [
        { label: "Compact cards", value: "compact" },
        { label: "Detailed (outcomes and stack)", value: "detailed" },
      ],
    },
    background("white"),
    sectionLink,
    {
      name: "anchor",
      type: "text",
      admin: { description: 'Optional id so buttons can jump here, e.g. "capabilities" for #capabilities.' },
    },
  ],
};

const Services: Block = {
  slug: "services",
  labels: { singular: "Services list", plural: "Services lists" },
  admin: { group: "From collections" },
  fields: [
    heading(),
    {
      name: "display",
      type: "select",
      defaultValue: "compact",
      required: true,
      options: [
        { label: "Compact cards", value: "compact" },
        { label: "Detailed (deliverables)", value: "detailed" },
      ],
    },
    background("white"),
    sectionLink,
  ],
};

const CaseStudies: Block = {
  slug: "caseStudies",
  labels: { singular: "Case studies", plural: "Case studies" },
  admin: { group: "From collections" },
  fields: [heading(), background("white")],
};

const Blueprints: Block = {
  slug: "blueprints",
  labels: { singular: "AI blueprints", plural: "AI blueprints" },
  admin: { group: "From collections" },
  fields: [heading(), background("muted"), { name: "footnote", type: "text" }],
};

const Testimonials: Block = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  admin: { group: "From collections" },
  fields: [
    heading({ eyebrow: false }),
    background("muted"),
    {
      name: "testimonial",
      type: "relationship",
      relationTo: "testimonials",
      admin: { description: "Leave empty to show the first featured testimonial." },
    },
  ],
};

const Steps: Block = {
  slug: "steps",
  labels: { singular: "Numbered steps", plural: "Numbered steps" },
  fields: [
    heading(),
    background("muted"),
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea" },
      ],
    },
  ],
};

const CardGrid: Block = {
  slug: "cardGrid",
  labels: { singular: "Icon cards", plural: "Icon cards" },
  fields: [
    heading(),
    {
      type: "row",
      fields: [
        background("white"),
        columns,
        {
          name: "layout",
          type: "select",
          defaultValue: "stacked",
          required: true,
          options: [
            { label: "Heading above cards", value: "stacked" },
            { label: "Heading beside cards", value: "split" },
          ],
        },
      ],
    },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [iconField(), { name: "title", type: "text", required: true }, { name: "body", type: "textarea" }],
    },
  ],
};

const ListCards: Block = {
  slug: "listCards",
  labels: { singular: "Cards with bullet lists", plural: "Cards with bullet lists" },
  fields: [
    heading(),
    { type: "row", fields: [background("white"), columns] },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [iconField(), { name: "title", type: "text", required: true }, textList("points", "Bullet points")],
    },
  ],
};

const StoryMission: Block = {
  slug: "storyMission",
  labels: { singular: "Story and mission", plural: "Story and mission" },
  fields: [
    {
      name: "story",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", admin: { description: "Blank lines start a new paragraph." } },
        { ...stats, maxRows: 3 },
        linkField("link", "Link below the story (optional)", { optional: true }),
      ],
    },
    {
      name: "mission",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "quote", type: "textarea" },
        {
          name: "cards",
          type: "array",
          maxRows: 4,
          fields: [
            { name: "title", type: "text", required: true },
            { name: "body", type: "textarea" },
          ],
        },
      ],
    },
  ],
};

const Timeline: Block = {
  slug: "timeline",
  labels: { singular: "Timeline", plural: "Timelines" },
  fields: [
    heading({ lead: false }),
    background("white"),
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true, admin: { description: "e.g. a year" } },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea" },
      ],
    },
  ],
};

const Architecture: Block = {
  slug: "architecture",
  labels: { singular: "Architecture diagram", plural: "Architecture diagrams" },
  fields: [
    heading(),
    {
      type: "row",
      fields: [
        { name: "inputsTitle", type: "text", defaultValue: "Your data", required: true },
        { name: "coreTitle", type: "text", defaultValue: "AI core", required: true },
        { name: "outputsTitle", type: "text", defaultValue: "Where it shows up", required: true },
      ],
    },
    textList("inputs", "Left column items"),
    {
      name: "coreLayers",
      label: "Middle column layers",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "detail", type: "text" },
          ],
        },
      ],
    },
    textList("outputs", "Right column items"),
  ],
};

const Pricing: Block = {
  slug: "pricing",
  labels: { singular: "Plans", plural: "Plans" },
  fields: [
    heading(),
    background("white"),
    {
      name: "plans",
      type: "array",
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", required: true },
            { name: "duration", type: "text" },
          ],
        },
        { name: "body", type: "textarea" },
        textList("points", "Included"),
        { name: "featured", type: "checkbox", label: "Highlight as most popular" },
        linkField("button", "Button", { optional: true }),
      ],
    },
  ],
};

const Faq: Block = {
  slug: "faq",
  labels: { singular: "FAQ", plural: "FAQs" },
  fields: [
    heading({ lead: false }),
    background("muted"),
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};

const Callout: Block = {
  slug: "callout",
  labels: { singular: "Callout box", plural: "Callout boxes" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "body", type: "textarea" },
    linkField("button", "Button", { optional: true }),
  ],
};

const Content: Block = {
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

const Contact: Block = {
  slug: "contact",
  labels: { singular: "Contact form", plural: "Contact forms" },
  fields: [
    heading({ lead: false }),
    {
      name: "panel",
      label: "Blue contact panel",
      type: "group",
      admin: { description: "Email, phone, location and hours come from Site Settings." },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "lead", type: "textarea" },
      ],
    },
    {
      name: "form",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "lead", type: "text" },
        { ...textList("serviceOptions"), admin: { description: "Choices in the 'Service needed' dropdown." } },
        {
          type: "row",
          fields: [
            { name: "submitLabel", type: "text", defaultValue: "Submit Proposal" },
            { name: "successTitle", type: "text", defaultValue: "Message received" },
          ],
        },
      ],
    },
  ],
};

const Cta: Block = {
  slug: "cta",
  labels: { singular: "Call-to-action banner", plural: "Call-to-action banners" },
  admin: { disableBlockName: true },
  fields: [
    {
      type: "row",
      fields: [
        { name: "title", type: "text", admin: { description: "Empty = default from Site Settings" } },
        { name: "lead", type: "textarea" },
      ],
    },
  ],
};

export const pageBlocks: Block[] = [
  Hero,
  LogoStrip,
  AiCapabilities,
  Services,
  CaseStudies,
  Blueprints,
  Testimonials,
  Steps,
  CardGrid,
  ListCards,
  StoryMission,
  Timeline,
  Architecture,
  Pricing,
  Faq,
  Callout,
  Content,
  Contact,
  Cta,
];
