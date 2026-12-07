/**
 * Loads the starter content from ./data.ts into Payload.
 *
 *   npm run seed            fills only empty collections/globals (safe to re-run)
 *   npm run seed -- --reset  overwrites everything with the starter content
 */
import { getPayload } from "payload";
import config from "../payload.config";
import * as data from "./data";

const reset = process.argv.includes("--reset");
const payload = await getPayload({ config });
// No Next.js cache to revalidate from a CLI script.
const context = { disableRevalidate: true };

type SeedableCollection = "ai-capabilities" | "services" | "testimonials" | "projects";

async function seedCollection(collection: SeedableCollection, docs: Record<string, unknown>[]) {
  const { totalDocs } = await payload.count({ collection });
  if (totalDocs > 0 && !reset) {
    payload.logger.info(`↷ ${collection}: has ${totalDocs} docs, skipped`);
    return;
  }
  if (reset) await payload.delete({ collection, where: { id: { exists: true } }, context });

  for (const [i, doc] of docs.entries()) {
    await payload.create({ collection, data: { ...doc, order: i } as never, context });
  }
  payload.logger.info(`✓ ${collection}: ${docs.length} docs`);
}

async function seedGlobal(slug: Parameters<typeof payload.updateGlobal>[0]["slug"], value: object) {
  const existing = (await payload.findGlobal({ slug })) as { updatedAt?: string };
  if (existing.updatedAt && !reset) {
    payload.logger.info(`↷ ${slug}: already edited, skipped`);
    return;
  }
  await payload.updateGlobal({ slug, data: value as never, context });
  payload.logger.info(`✓ ${slug}`);
}

await seedCollection("ai-capabilities", data.aiCapabilities);
await seedCollection("services", data.services);
await seedCollection("testimonials", data.testimonials);

// Projects reference testimonials by id
const { docs: allTestimonials } = await payload.find({ collection: "testimonials", limit: 100 });
await seedCollection(
  "projects",
  data.projects.map(({ testimonialName, ...p }) => ({
    ...p,
    testimonial: allTestimonials.find((t) => t.name === testimonialName)?.id,
  })),
);

await seedGlobal("site-settings", data.siteSettings);
await seedGlobal("home-page", data.homePage);
await seedGlobal("ai-solutions-page", data.aiSolutionsPage);
await seedGlobal("services-page", data.servicesPage);
await seedGlobal("work-page", data.workPage);
await seedGlobal("about-page", data.aboutPage);
await seedGlobal("contact-page", data.contactPage);

// Pages collection: create the starter pages that don't exist yet
for (const page of data.pages) {
  const { totalDocs } = await payload.count({ collection: "pages", where: { slug: { equals: page.slug } } });
  if (totalDocs > 0 && !reset) {
    payload.logger.info(`↷ pages/${page.slug}: exists, skipped`);
    continue;
  }
  if (totalDocs > 0) await payload.delete({ collection: "pages", where: { slug: { equals: page.slug } }, context });
  await payload.create({ collection: "pages", data: page as never, context });
  payload.logger.info(`✓ pages/${page.slug}`);
}

payload.logger.info("Seed complete.");
process.exit(0);
