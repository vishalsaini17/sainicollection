import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_ai_capabilities_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_services_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_projects_type" AS ENUM('case-study', 'blueprint');
  CREATE TYPE "public"."enum_projects_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_contact_submissions_status" AS ENUM('new', 'contacted', 'closed');
  CREATE TYPE "public"."enum_ai_solutions_page_industries_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_ai_solutions_page_guardrails_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_services_page_tech_groups_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TYPE "public"."enum_about_page_values_icon" AS ENUM('arrowRight', 'arrowUpRight', 'sparkles', 'brain', 'bot', 'workflow', 'fileSearch', 'chart', 'eye', 'database', 'code', 'layout', 'server', 'cart', 'globe', 'palette', 'shield', 'zap', 'check', 'mail', 'phone', 'mapPin', 'clock', 'menu', 'close', 'layers', 'message', 'cpu', 'target', 'users', 'quote', 'star', 'rocket', 'lock', 'refresh', 'plus');
  CREATE TABLE "ai_capabilities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"icon" "enum_ai_capabilities_icon" DEFAULT 'sparkles' NOT NULL,
  	"summary" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ai_capabilities_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"icon" "enum_services_icon" DEFAULT 'sparkles' NOT NULL,
  	"summary" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"type" "enum_projects_type" DEFAULT 'case-study' NOT NULL,
  	"client" varchar,
  	"industry" varchar,
  	"status_label" varchar DEFAULT 'Live project',
  	"summary" varchar,
  	"image_id" integer,
  	"testimonial_id" integer,
  	"icon" "enum_projects_icon" DEFAULT 'sparkles',
  	"problem" varchar,
  	"solution" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"rating" numeric DEFAULT 5,
  	"featured" boolean DEFAULT true,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar
  );
  
  CREATE TABLE "contact_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"service" varchar,
  	"message" varchar NOT NULL,
  	"status" "enum_contact_submissions_status" DEFAULT 'new',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"ai_capabilities_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"testimonials_id" integer,
  	"media_id" integer,
  	"contact_submissions_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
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
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"tagline" varchar,
  	"description" varchar,
  	"footer_blurb" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"location" varchar,
  	"hours" varchar,
  	"cta_banner_title" varchar NOT NULL,
  	"cta_banner_lead" varchar,
  	"cta_banner_primary_label" varchar DEFAULT 'Book a free consultation',
  	"cta_banner_secondary_label" varchar DEFAULT 'Explore AI solutions',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "ai_capabilities_texts" ADD CONSTRAINT "ai_capabilities_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ai_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_details" ADD CONSTRAINT "projects_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_testimonial_id_testimonials_id_fk" FOREIGN KEY ("testimonial_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ai_capabilities_fk" FOREIGN KEY ("ai_capabilities_id") REFERENCES "public"."ai_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_submissions_fk" FOREIGN KEY ("contact_submissions_id") REFERENCES "public"."contact_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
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
  CREATE INDEX "ai_capabilities_updated_at_idx" ON "ai_capabilities" USING btree ("updated_at");
  CREATE INDEX "ai_capabilities_created_at_idx" ON "ai_capabilities" USING btree ("created_at");
  CREATE INDEX "ai_capabilities_texts_order_parent" ON "ai_capabilities_texts" USING btree ("order","parent_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services_texts_order_parent" ON "services_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_details_order_idx" ON "projects_details" USING btree ("_order");
  CREATE INDEX "projects_details_parent_id_idx" ON "projects_details" USING btree ("_parent_id");
  CREATE INDEX "projects_image_idx" ON "projects" USING btree ("image_id");
  CREATE INDEX "projects_testimonial_idx" ON "projects" USING btree ("testimonial_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_texts_order_parent" ON "projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "contact_submissions_updated_at_idx" ON "contact_submissions" USING btree ("updated_at");
  CREATE INDEX "contact_submissions_created_at_idx" ON "contact_submissions" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_ai_capabilities_id_idx" ON "payload_locked_documents_rels" USING btree ("ai_capabilities_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_contact_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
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

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "ai_capabilities" CASCADE;
  DROP TABLE "ai_capabilities_texts" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "projects_details" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "contact_submissions" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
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
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TYPE "public"."enum_ai_capabilities_icon";
  DROP TYPE "public"."enum_services_icon";
  DROP TYPE "public"."enum_projects_type";
  DROP TYPE "public"."enum_projects_icon";
  DROP TYPE "public"."enum_contact_submissions_status";
  DROP TYPE "public"."enum_ai_solutions_page_industries_icon";
  DROP TYPE "public"."enum_ai_solutions_page_guardrails_icon";
  DROP TYPE "public"."enum_services_page_tech_groups_icon";
  DROP TYPE "public"."enum_about_page_values_icon";`)
}
