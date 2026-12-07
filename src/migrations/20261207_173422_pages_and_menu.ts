import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_features_items_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_features_items_icon" DEFAULT 'sparkles' NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "pages_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT false,
  	"navigation_show_in_footer" boolean DEFAULT false,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 10,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT false;
  ALTER TABLE "home_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "navigation_order" numeric DEFAULT 1;
  ALTER TABLE "home_page" ADD COLUMN "navigation_badge" varchar;
  ALTER TABLE "ai_solutions_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT true;
  ALTER TABLE "ai_solutions_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT false;
  ALTER TABLE "ai_solutions_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "ai_solutions_page" ADD COLUMN "navigation_order" numeric DEFAULT 2;
  ALTER TABLE "ai_solutions_page" ADD COLUMN "navigation_badge" varchar DEFAULT 'New';
  ALTER TABLE "services_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT true;
  ALTER TABLE "services_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT false;
  ALTER TABLE "services_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "services_page" ADD COLUMN "navigation_order" numeric DEFAULT 3;
  ALTER TABLE "services_page" ADD COLUMN "navigation_badge" varchar;
  ALTER TABLE "work_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT true;
  ALTER TABLE "work_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT true;
  ALTER TABLE "work_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "work_page" ADD COLUMN "navigation_order" numeric DEFAULT 4;
  ALTER TABLE "work_page" ADD COLUMN "navigation_badge" varchar;
  ALTER TABLE "about_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT true;
  ALTER TABLE "about_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT true;
  ALTER TABLE "about_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "about_page" ADD COLUMN "navigation_order" numeric DEFAULT 5;
  ALTER TABLE "about_page" ADD COLUMN "navigation_badge" varchar;
  ALTER TABLE "contact_page" ADD COLUMN "navigation_show_in_navbar" boolean DEFAULT false;
  ALTER TABLE "contact_page" ADD COLUMN "navigation_show_in_footer" boolean DEFAULT true;
  ALTER TABLE "contact_page" ADD COLUMN "navigation_label" varchar;
  ALTER TABLE "contact_page" ADD COLUMN "navigation_order" numeric DEFAULT 6;
  ALTER TABLE "contact_page" ADD COLUMN "navigation_badge" varchar;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_features_items_order_idx" ON "pages_blocks_features_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_items_parent_id_idx" ON "pages_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "pages_blocks_features" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_features_items" CASCADE;
  DROP TABLE "pages_blocks_features" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "home_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "home_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "home_page" DROP COLUMN "navigation_label";
  ALTER TABLE "home_page" DROP COLUMN "navigation_order";
  ALTER TABLE "home_page" DROP COLUMN "navigation_badge";
  ALTER TABLE "ai_solutions_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "ai_solutions_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "ai_solutions_page" DROP COLUMN "navigation_label";
  ALTER TABLE "ai_solutions_page" DROP COLUMN "navigation_order";
  ALTER TABLE "ai_solutions_page" DROP COLUMN "navigation_badge";
  ALTER TABLE "services_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "services_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "services_page" DROP COLUMN "navigation_label";
  ALTER TABLE "services_page" DROP COLUMN "navigation_order";
  ALTER TABLE "services_page" DROP COLUMN "navigation_badge";
  ALTER TABLE "work_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "work_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "work_page" DROP COLUMN "navigation_label";
  ALTER TABLE "work_page" DROP COLUMN "navigation_order";
  ALTER TABLE "work_page" DROP COLUMN "navigation_badge";
  ALTER TABLE "about_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "about_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "about_page" DROP COLUMN "navigation_label";
  ALTER TABLE "about_page" DROP COLUMN "navigation_order";
  ALTER TABLE "about_page" DROP COLUMN "navigation_badge";
  ALTER TABLE "contact_page" DROP COLUMN "navigation_show_in_navbar";
  ALTER TABLE "contact_page" DROP COLUMN "navigation_show_in_footer";
  ALTER TABLE "contact_page" DROP COLUMN "navigation_label";
  ALTER TABLE "contact_page" DROP COLUMN "navigation_order";
  ALTER TABLE "contact_page" DROP COLUMN "navigation_badge";
  DROP TYPE "public"."enum_pages_blocks_features_items_icon";`)
}
