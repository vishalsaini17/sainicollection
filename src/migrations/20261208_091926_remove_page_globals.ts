import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_features_items" CASCADE;
  DROP TABLE "pages_blocks_features" CASCADE;
  DROP TABLE "home_page_stats" CASCADE;
  DROP TABLE "home_page_process_steps" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "ai_solutions_page_core_layers" CASCADE;
  DROP TABLE "ai_solutions_page_industries" CASCADE;
  DROP TABLE "ai_solutions_page_guardrails" CASCADE;
  DROP TABLE "ai_solutions_page_engagements" CASCADE;
  DROP TABLE "ai_solutions_page_faqs" CASCADE;
  DROP TABLE "ai_solutions_page" CASCADE;
  DROP TABLE "ai_solutions_page_texts" CASCADE;
  DROP TABLE "services_page_tech_groups" CASCADE;
  DROP TABLE "services_page" CASCADE;
  DROP TABLE "services_page_texts" CASCADE;
  DROP TABLE "work_page" CASCADE;
  DROP TABLE "about_page_journey_stats" CASCADE;
  DROP TABLE "about_page_mission_cards" CASCADE;
  DROP TABLE "about_page_values" CASCADE;
  DROP TABLE "about_page_timeline" CASCADE;
  DROP TABLE "about_page" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "contact_page_texts" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_features_items_icon";
  DROP TYPE "public"."enum_ai_solutions_page_industries_icon";
  DROP TYPE "public"."enum_ai_solutions_page_guardrails_icon";
  DROP TYPE "public"."enum_services_page_tech_groups_icon";
  DROP TYPE "public"."enum_about_page_values_icon";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_features_items_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_ai_solutions_page_industries_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_ai_solutions_page_guardrails_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_services_page_tech_groups_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_about_page_values_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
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
  
  CREATE TABLE "home_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT true,
  	"navigation_show_in_footer" boolean DEFAULT false,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 1,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lead" varchar,
  	"primary_cta_label" varchar NOT NULL,
  	"primary_cta_href" varchar NOT NULL,
  	"secondary_cta_label" varchar NOT NULL,
  	"secondary_cta_href" varchar NOT NULL,
  	"badge_title" varchar,
  	"badge_subtitle" varchar,
  	"ai_section_eyebrow" varchar,
  	"ai_section_title" varchar NOT NULL,
  	"ai_section_lead" varchar,
  	"services_section_eyebrow" varchar,
  	"services_section_title" varchar NOT NULL,
  	"services_section_lead" varchar,
  	"process_section_eyebrow" varchar,
  	"process_section_title" varchar NOT NULL,
  	"process_section_lead" varchar,
  	"testimonials_section_title" varchar NOT NULL,
  	"testimonials_section_lead" varchar,
  	"cta_title" varchar,
  	"cta_lead" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ai_solutions_page_core_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"detail" varchar
  );
  
  CREATE TABLE "ai_solutions_page_industries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_ai_solutions_page_industries_icon" DEFAULT 'sparkles' NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "ai_solutions_page_guardrails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_ai_solutions_page_guardrails_icon" DEFAULT 'sparkles' NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "ai_solutions_page_engagements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duration" varchar,
  	"body" varchar,
  	"featured" boolean
  );
  
  CREATE TABLE "ai_solutions_page_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "ai_solutions_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT true,
  	"navigation_show_in_footer" boolean DEFAULT false,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 2,
  	"navigation_badge" varchar DEFAULT 'New',
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lead" varchar,
  	"primary_cta_label" varchar NOT NULL,
  	"primary_cta_href" varchar NOT NULL,
  	"secondary_cta_label" varchar NOT NULL,
  	"secondary_cta_href" varchar NOT NULL,
  	"capabilities_section_eyebrow" varchar,
  	"capabilities_section_title" varchar NOT NULL,
  	"capabilities_section_lead" varchar,
  	"architecture_section_eyebrow" varchar,
  	"architecture_section_title" varchar NOT NULL,
  	"architecture_section_lead" varchar,
  	"industries_section_eyebrow" varchar,
  	"industries_section_title" varchar NOT NULL,
  	"industries_section_lead" varchar,
  	"guardrails_section_eyebrow" varchar,
  	"guardrails_section_title" varchar NOT NULL,
  	"guardrails_section_lead" varchar,
  	"engagement_section_eyebrow" varchar,
  	"engagement_section_title" varchar NOT NULL,
  	"engagement_section_lead" varchar,
  	"faq_section_eyebrow" varchar,
  	"faq_section_title" varchar NOT NULL,
  	"cta_title" varchar,
  	"cta_lead" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ai_solutions_page_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "services_page_tech_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_page_tech_groups_icon" DEFAULT 'sparkles' NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "services_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT true,
  	"navigation_show_in_footer" boolean DEFAULT false,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 3,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lead" varchar,
  	"ai_callout_eyebrow" varchar,
  	"ai_callout_title" varchar NOT NULL,
  	"ai_callout_body" varchar,
  	"ai_callout_button_label" varchar,
  	"tech_section_eyebrow" varchar,
  	"tech_section_title" varchar NOT NULL,
  	"tech_section_lead" varchar,
  	"cta_title" varchar,
  	"cta_lead" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "services_page_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "work_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT true,
  	"navigation_show_in_footer" boolean DEFAULT true,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 4,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lead" varchar,
  	"blueprints_section_eyebrow" varchar,
  	"blueprints_section_title" varchar NOT NULL,
  	"blueprints_section_lead" varchar,
  	"blueprints_footnote" varchar,
  	"cta_title" varchar,
  	"cta_lead" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_page_journey_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_mission_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "about_page_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_about_page_values_icon" DEFAULT 'sparkles' NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "about_page_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT true,
  	"navigation_show_in_footer" boolean DEFAULT true,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 5,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lead" varchar,
  	"journey_title" varchar NOT NULL,
  	"journey_body" varchar,
  	"mission_title" varchar NOT NULL,
  	"mission_quote" varchar,
  	"values_section_eyebrow" varchar,
  	"values_section_title" varchar NOT NULL,
  	"story_section_eyebrow" varchar,
  	"story_section_title" varchar NOT NULL,
  	"cta_title" varchar,
  	"cta_lead" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"navigation_show_in_navbar" boolean DEFAULT false,
  	"navigation_show_in_footer" boolean DEFAULT true,
  	"navigation_label" varchar,
  	"navigation_order" numeric DEFAULT 6,
  	"navigation_badge" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"panel_title" varchar NOT NULL,
  	"panel_lead" varchar,
  	"form_title" varchar NOT NULL,
  	"form_lead" varchar,
  	"form_submit_label" varchar DEFAULT 'Submit Proposal',
  	"form_success_title" varchar DEFAULT 'Message received',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_stats" ADD CONSTRAINT "home_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_process_steps" ADD CONSTRAINT "home_page_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_core_layers" ADD CONSTRAINT "ai_solutions_page_core_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_industries" ADD CONSTRAINT "ai_solutions_page_industries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_guardrails" ADD CONSTRAINT "ai_solutions_page_guardrails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_engagements" ADD CONSTRAINT "ai_solutions_page_engagements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_faqs" ADD CONSTRAINT "ai_solutions_page_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ai_solutions_page_texts" ADD CONSTRAINT "ai_solutions_page_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ai_solutions_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_page_tech_groups" ADD CONSTRAINT "services_page_tech_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_page_texts" ADD CONSTRAINT "services_page_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_journey_stats" ADD CONSTRAINT "about_page_journey_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_mission_cards" ADD CONSTRAINT "about_page_mission_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_values" ADD CONSTRAINT "about_page_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_timeline" ADD CONSTRAINT "about_page_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_texts" ADD CONSTRAINT "contact_page_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_features_items_order_idx" ON "pages_blocks_features_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_items_parent_id_idx" ON "pages_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "pages_blocks_features" USING btree ("_path");
  CREATE INDEX "home_page_stats_order_idx" ON "home_page_stats" USING btree ("_order");
  CREATE INDEX "home_page_stats_parent_id_idx" ON "home_page_stats" USING btree ("_parent_id");
  CREATE INDEX "home_page_process_steps_order_idx" ON "home_page_process_steps" USING btree ("_order");
  CREATE INDEX "home_page_process_steps_parent_id_idx" ON "home_page_process_steps" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_core_layers_order_idx" ON "ai_solutions_page_core_layers" USING btree ("_order");
  CREATE INDEX "ai_solutions_page_core_layers_parent_id_idx" ON "ai_solutions_page_core_layers" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_industries_order_idx" ON "ai_solutions_page_industries" USING btree ("_order");
  CREATE INDEX "ai_solutions_page_industries_parent_id_idx" ON "ai_solutions_page_industries" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_guardrails_order_idx" ON "ai_solutions_page_guardrails" USING btree ("_order");
  CREATE INDEX "ai_solutions_page_guardrails_parent_id_idx" ON "ai_solutions_page_guardrails" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_engagements_order_idx" ON "ai_solutions_page_engagements" USING btree ("_order");
  CREATE INDEX "ai_solutions_page_engagements_parent_id_idx" ON "ai_solutions_page_engagements" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_faqs_order_idx" ON "ai_solutions_page_faqs" USING btree ("_order");
  CREATE INDEX "ai_solutions_page_faqs_parent_id_idx" ON "ai_solutions_page_faqs" USING btree ("_parent_id");
  CREATE INDEX "ai_solutions_page_texts_order_parent" ON "ai_solutions_page_texts" USING btree ("order","parent_id");
  CREATE INDEX "services_page_tech_groups_order_idx" ON "services_page_tech_groups" USING btree ("_order");
  CREATE INDEX "services_page_tech_groups_parent_id_idx" ON "services_page_tech_groups" USING btree ("_parent_id");
  CREATE INDEX "services_page_texts_order_parent" ON "services_page_texts" USING btree ("order","parent_id");
  CREATE INDEX "about_page_journey_stats_order_idx" ON "about_page_journey_stats" USING btree ("_order");
  CREATE INDEX "about_page_journey_stats_parent_id_idx" ON "about_page_journey_stats" USING btree ("_parent_id");
  CREATE INDEX "about_page_mission_cards_order_idx" ON "about_page_mission_cards" USING btree ("_order");
  CREATE INDEX "about_page_mission_cards_parent_id_idx" ON "about_page_mission_cards" USING btree ("_parent_id");
  CREATE INDEX "about_page_values_order_idx" ON "about_page_values" USING btree ("_order");
  CREATE INDEX "about_page_values_parent_id_idx" ON "about_page_values" USING btree ("_parent_id");
  CREATE INDEX "about_page_timeline_order_idx" ON "about_page_timeline" USING btree ("_order");
  CREATE INDEX "about_page_timeline_parent_id_idx" ON "about_page_timeline" USING btree ("_parent_id");
  CREATE INDEX "contact_page_texts_order_parent" ON "contact_page_texts" USING btree ("order","parent_id");
  CREATE INDEX "site_settings_texts_order_parent" ON "site_settings_texts" USING btree ("order","parent_id");`)
}
