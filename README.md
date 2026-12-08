# Saini Collection website

Company website (Next.js 16) with **Payload CMS 3** built in. All page content is
edited in the admin panel; the site itself stays fully static and fast.

- Website: http://localhost:3000
- CMS admin: http://localhost:3000/admin

## First-time setup

1. Have PostgreSQL running and the database created (`sainicollection_db`).
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `PAYLOAD_SECRET`.
3. Install and prepare the database:

   ```bash
   npm install
   npm run migrate   # creates the CMS tables
   npm run seed      # loads the starter website content
   npm run dev
   ```

4. Open `/admin` and create your admin account (the first user screen appears
   only while there are no users).

## Editing content

| In the admin                     | Controls                                                    |
| -------------------------------- | ----------------------------------------------------------- |
| **Pages → Pages**                | Every page on the site (Home, AI Solutions, Services, Work, About, Contact, Terms, and any you add), built from sections |
| **Content → AI Capabilities**    | The 6 AI capability cards (Home, AI Solutions, footer)      |
| **Content → Services**           | Service cards (Home, Services, footer)                      |
| **Content → Projects**           | Case studies and AI blueprints on the Work page             |
| **Content → Testimonials**       | Client quotes (featured ones appear on Home)                |
| **Content → Media**              | Uploaded images (e.g. a case study screenshot)              |
| **Inbox → Enquiries**            | Messages sent from the contact form                         |
| **Settings → Site Settings**     | Company name, contact details, default CTA banner           |

### Building pages from sections

A page is live at `/its-slug`; the page with slug `home` is the home page.
In **Page sections**, add, remove and drag sections into any order:

| Section | Use it for |
| ------- | ---------- |
| Hero | Page heading with buttons and stats; optionally beside the AI console |
| Scrolling text strip | A looping row of words (e.g. technology names) |
| AI capabilities list / Services list | Cards from those collections, compact or detailed |
| Case studies / AI blueprints | Projects from **Content → Projects** |
| Testimonial | One client quote (a chosen one, or the first featured) |
| Numbered steps | A process, with arrows between steps |
| Icon cards | Cards with icon, title and text; heading above or beside |
| Cards with bullet lists | e.g. industries or tech stack |
| Story and mission | The "Our Journey" + blue "Our Mission" pair |
| Timeline | Milestones |
| Architecture diagram | Inputs → AI core → outputs |
| Plans | Engagement or pricing cards, one highlighted |
| FAQ | Expandable questions |
| Callout box | A highlighted message with a button |
| Text content | Rich text, e.g. legal pages |
| Contact form | Contact details panel + enquiry form |
| Call-to-action banner | Blue banner (text defaults to Site Settings) |

Most sections also have a background choice (white, light grey, dark navy).

In titles, wrap words in `*asterisks*` to show them in brand blue, e.g.
`We Build *AI Solutions* That Grow Your Business`.

### Navbar and footer links

Every page in **Pages → Pages** has a **Menu** box in the
sidebar of its edit screen:

- **Show in navbar** / **Show in footer**: tick to link the page there. An
  unticked page is still live; it's just not in that menu.
- **Menu label**: the link text (defaults to the page title).
- **Menu order**: lower numbers come first.
- **Badge**: a small tag next to the navbar link, such as "New".

The "Get Started" button always links to Contact.

Saved changes appear on the site immediately (pages are cached and the cache is
cleared on save; see `src/lib/cms.ts` and `src/payload/revalidate.ts`).

## Changing the CMS schema

Collections, globals and page section blocks live in `src/payload/`. To add a
new section type, add it to `src/payload/blocks.ts`, add its component in
`src/components/blocks/` and register it in `src/components/blocks/index.tsx`.
After changing fields:

```bash
npm run migrate:create -- describe-your-change   # writes a file in src/migrations
npm run migrate                                   # applies it
npm run generate:types                            # refreshes src/payload-types.ts
```

The database schema is managed only by migrations (`push: false`), so dev,
build and production always agree. Commit the migration files.

## Scripts

| Script                       | What it does                                              |
| ---------------------------- | --------------------------------------------------------- |
| `npm run dev` / `build` / `start` | Next.js as usual (the build doesn't need the database; pages render at request time) |
| `npm run start:server`       | Production start: apply migrations, then start the site   |
| `npm run migrate`            | Apply pending database migrations                          |
| `npm run seed`               | Fill empty collections/pages with starter content          |
| `npm run seed -- --reset`    | **Overwrite** all CMS content with the starter content     |
| `npm run generate:types`     | Regenerate TypeScript types from the CMS config            |
| `npm run generate:importmap` | Regenerate the admin import map (after adding custom admin components) |

The Payload scripts use `--use-swc` because Payload's default TypeScript loader
(tsx) crashes on Node 25 when loading one of its dependencies.

## Project layout

```
src/
  app/(frontend)/     website routes: / and /[slug], both drawn from the Pages collection
  app/(payload)/      Payload admin + REST/GraphQL API (generated, rarely edited)
  payload/            CMS collections, globals, page section blocks, shared fields, hooks
  components/blocks/  one React component per page section (+ shared Section wrapper)
  payload.config.ts   Payload configuration (Postgres adapter, collections, globals)
  lib/cms.ts          cached data helpers used by every page
  seed/               starter content + seed script
  migrations/         database migrations
```
