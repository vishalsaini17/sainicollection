import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { AiCapabilities } from "./payload/collections/AiCapabilities";
import { ContactSubmissions } from "./payload/collections/ContactSubmissions";
import { Media } from "./payload/collections/Media";
import { Pages } from "./payload/collections/Pages";
import { Projects } from "./payload/collections/Projects";
import { Services } from "./payload/collections/Services";
import { Testimonials } from "./payload/collections/Testimonials";
import { Users } from "./payload/collections/Users";
import { pageGlobals } from "./payload/globals/pages";
import { SiteSettings } from "./payload/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

if (!process.env.PAYLOAD_SECRET) throw new Error("PAYLOAD_SECRET is missing from .env");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing from .env");

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | Saini Collection CMS" },
  },
  collections: [Pages, AiCapabilities, Services, Projects, Testimonials, Media, ContactSubmissions, Users],
  globals: [...pageGlobals, SiteSettings],
  // Rich text editor for the "Text content" section of Pages.
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    // Schema changes go through migrations (npm run migrate:create / migrate),
    // so dev, build and production all see the same tables.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
});
