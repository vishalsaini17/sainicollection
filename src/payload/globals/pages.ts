import type { Field, GlobalConfig } from "payload";
import { anyone, authenticated } from "../access";
import { headingField, iconField, linkField, navigationField, seoField } from "../fields";
import { revalidateGlobal } from "../revalidate";

/** Every page global: public read, editor update, revalidate on save, SEO in the sidebar. */
const pageGlobal = (
  slug: string,
  label: string,
  menu: Parameters<typeof navigationField>[0],
  fields: Field[],
): GlobalConfig => ({
  slug,
  label,
  admin: { group: "Pages" },
  access: { read: anyone, update: authenticated },
  hooks: revalidateGlobal(slug),
  fields: [navigationField(menu), seoField, ...fields],
});

const ctaOverride: Field = {
  name: "cta",
  label: "Call-to-action banner (optional override)",
  type: "group",
  admin: { description: "Leave empty to use the default from Site Settings." },
  fields: [
    { name: "title", type: "text" },
    { name: "lead", type: "textarea" },
  ],
};

const titledItems = (name: string, withIcon = true): Field => ({
  name,
  type: "array",
  fields: [
    ...(withIcon ? [iconField()] : []),
    { name: "title", type: "text", required: true },
    { name: "body", type: "textarea" },
  ],
});

// ───────────────────────── Home ─────────────────────────
export const HomePage = pageGlobal("home-page", "Home", { navbar: true, order: 1 }, [
  {
    type: "tabs",
    tabs: [
      {
        label: "Hero",
        fields: [
          headingField("hero", "Hero"),
          {
            type: "row",
            fields: [linkField("primaryCta", "Primary button"), linkField("secondaryCta", "Secondary button")],
          },
          {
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
          },
          {
            name: "badge",
            label: "Floating badge on the AI console",
            type: "group",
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
      },
      {
        label: "Sections",
        description:
          "AI capabilities, services and testimonials themselves are edited in their own collections.",
        fields: [
          headingField("aiSection", "AI capabilities section"),
          headingField("servicesSection", "Services section"),
          headingField("processSection", "Process section"),
          {
            name: "processSteps",
            type: "array",
            fields: [
              { name: "title", type: "text", required: true },
              { name: "body", type: "textarea" },
            ],
          },
          headingField("testimonialsSection", "Testimonials section", { eyebrow: false }),
          ctaOverride,
        ],
      },
    ],
  },
]);

// ───────────────────────── About ─────────────────────────
export const AboutPage = pageGlobal("about-page", "About", { navbar: true, footer: true, order: 5 }, [
  {
    type: "tabs",
    tabs: [
      {
        label: "Hero & story",
        fields: [
          headingField("hero", "Hero"),
          {
            name: "journey",
            type: "group",
            admin: { description: "Also shown on the Home page." },
            fields: [
              { name: "title", type: "text", required: true },
              { name: "body", type: "textarea", admin: { description: "Blank lines start a new paragraph." } },
              {
                name: "stats",
                type: "array",
                maxRows: 3,
                fields: [
                  {
                    type: "row",
                    fields: [
                      { name: "value", type: "text", required: true },
                      { name: "label", type: "text", required: true },
                    ],
                  },
                ],
              },
            ],
          },
          {
            name: "mission",
            type: "group",
            admin: { description: "Also shown on the Home page." },
            fields: [
              { name: "title", type: "text", required: true },
              { name: "quote", type: "textarea" },
              titledItems("cards", false),
            ],
          },
        ],
      },
      {
        label: "Values & timeline",
        fields: [
          headingField("valuesSection", "Values section", { lead: false }),
          titledItems("values"),
          headingField("storySection", "Timeline section", { lead: false }),
          {
            name: "timeline",
            type: "array",
            fields: [
              { name: "label", type: "text", required: true },
              { name: "title", type: "text", required: true },
              { name: "body", type: "textarea" },
            ],
          },
          ctaOverride,
        ],
      },
    ],
  },
]);

// ───────────────────────── AI Solutions ─────────────────────────
export const AiSolutionsPage = pageGlobal("ai-solutions-page", "AI Solutions", { navbar: true, order: 2, badge: "New" }, [
  {
    type: "tabs",
    tabs: [
      {
        label: "Hero & capabilities",
        fields: [
          headingField("hero", "Hero"),
          {
            type: "row",
            fields: [linkField("primaryCta", "Primary button"), linkField("secondaryCta", "Secondary button")],
          },
          headingField("capabilitiesSection", "Capabilities section"),
        ],
      },
      {
        label: "Architecture",
        fields: [
          headingField("architectureSection", "Architecture section"),
          { name: "dataSources", type: "text", hasMany: true, label: "Your data (left column)" },
          {
            name: "coreLayers",
            label: "AI core (middle column)",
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
          { name: "channels", type: "text", hasMany: true, label: "Where it shows up (right column)" },
        ],
      },
      {
        label: "Industries & trust",
        fields: [
          headingField("industriesSection", "Industries section"),
          {
            name: "industries",
            type: "array",
            fields: [
              iconField(),
              { name: "name", type: "text", required: true },
              { name: "uses", type: "text", hasMany: true },
            ],
          },
          headingField("guardrailsSection", "Responsible AI section"),
          titledItems("guardrails"),
        ],
      },
      {
        label: "Engagements & FAQ",
        fields: [
          headingField("engagementSection", "Engagement section"),
          {
            name: "engagements",
            type: "array",
            fields: [
              {
                type: "row",
                fields: [
                  { name: "name", type: "text", required: true },
                  { name: "duration", type: "text" },
                ],
              },
              { name: "body", type: "textarea" },
              { name: "points", type: "text", hasMany: true },
              { name: "featured", type: "checkbox", label: "Highlight as most popular" },
            ],
          },
          headingField("faqSection", "FAQ section", { lead: false }),
          {
            name: "faqs",
            type: "array",
            fields: [
              { name: "question", type: "text", required: true },
              { name: "answer", type: "textarea", required: true },
            ],
          },
          ctaOverride,
        ],
      },
    ],
  },
]);

// ───────────────────────── Services ─────────────────────────
export const ServicesPage = pageGlobal("services-page", "Services", { navbar: true, order: 3 }, [
  headingField("hero", "Hero"),
  {
    name: "aiCallout",
    label: "AI add-on callout",
    type: "group",
    fields: [
      { name: "eyebrow", type: "text" },
      { name: "title", type: "text", required: true },
      { name: "body", type: "textarea" },
      { name: "buttonLabel", type: "text" },
    ],
  },
  headingField("techSection", "Tech stack section"),
  {
    name: "techGroups",
    type: "array",
    fields: [
      iconField(),
      { name: "title", type: "text", required: true },
      { name: "items", type: "text", hasMany: true },
    ],
  },
  ctaOverride,
]);

// ───────────────────────── Work ─────────────────────────
export const WorkPage = pageGlobal("work-page", "Work", { navbar: true, footer: true, order: 4 }, [
  headingField("hero", "Hero"),
  headingField("blueprintsSection", "Blueprints section"),
  { name: "blueprintsFootnote", type: "text" },
  ctaOverride,
]);

// ───────────────────────── Contact ─────────────────────────
export const ContactPage = pageGlobal("contact-page", "Contact", { footer: true, order: 6 }, [
  headingField("hero", "Hero", { lead: false }),
  {
    name: "panel",
    label: "Blue contact panel",
    type: "group",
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
      {
        name: "serviceOptions",
        type: "text",
        hasMany: true,
        admin: { description: "Choices in the 'Service needed' dropdown." },
      },
      { name: "submitLabel", type: "text", defaultValue: "Submit Proposal" },
      { name: "successTitle", type: "text", defaultValue: "Message received" },
    ],
  },
]);

export const pageGlobals = [HomePage, AiSolutionsPage, ServicesPage, WorkPage, AboutPage, ContactPage];
