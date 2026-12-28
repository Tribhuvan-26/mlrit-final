import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_site_cookies_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_cookies_v_version_status" AS ENUM('draft', 'published');
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/cookies' BEFORE 'about/timeline';
  CREATE TABLE "payload"."site_cookies_cookies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"purpose" varchar,
  	"duration" varchar,
  	"kind" varchar,
  	"item_id" varchar
  );
  
  CREATE TABLE "payload"."site_cookies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Legal',
  	"title_lead" varchar DEFAULT 'How we use',
  	"title_accent" varchar DEFAULT 'cookies.',
  	"intro" varchar DEFAULT 'This website does not set cookies for visitors, and it does not use analytics, advertising or tracking cookies. The only cookie it sets is the one that keeps a staff member signed in to the content admin after they log in.',
  	"closing" varchar DEFAULT 'Because the sign-in cookie is strictly necessary for staff to use the admin, no consent banner is shown. If cookies for any other purpose are ever added, this page will be updated first and consent will be asked before they are set.',
  	"_status" "payload"."enum_site_cookies_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."_site_cookies_v_version_cookies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"purpose" varchar,
  	"duration" varchar,
  	"kind" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_site_cookies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'Legal',
  	"version_title_lead" varchar DEFAULT 'How we use',
  	"version_title_accent" varchar DEFAULT 'cookies.',
  	"version_intro" varchar DEFAULT 'This website does not set cookies for visitors, and it does not use analytics, advertising or tracking cookies. The only cookie it sets is the one that keeps a staff member signed in to the content admin after they log in.',
  	"version_closing" varchar DEFAULT 'Because the sign-in cookie is strictly necessary for staff to use the admin, no consent banner is shown. If cookies for any other purpose are ever added, this page will be updated first and consent will be asked before they are set.',
  	"version__status" "payload"."enum__site_cookies_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload"."site_cookies_cookies" ADD CONSTRAINT "site_cookies_cookies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_cookies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_cookies_v_version_cookies" ADD CONSTRAINT "_site_cookies_v_version_cookies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_cookies_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_cookies_cookies_order_idx" ON "payload"."site_cookies_cookies" USING btree ("_order");
  CREATE INDEX "site_cookies_cookies_parent_id_idx" ON "payload"."site_cookies_cookies" USING btree ("_parent_id");
  CREATE INDEX "site_cookies__status_idx" ON "payload"."site_cookies" USING btree ("_status");
  CREATE INDEX "_site_cookies_v_version_cookies_order_idx" ON "payload"."_site_cookies_v_version_cookies" USING btree ("_order");
  CREATE INDEX "_site_cookies_v_version_cookies_parent_id_idx" ON "payload"."_site_cookies_v_version_cookies" USING btree ("_parent_id");
  CREATE INDEX "_site_cookies_v_version_version__status_idx" ON "payload"."_site_cookies_v" USING btree ("version__status");
  CREATE INDEX "_site_cookies_v_created_at_idx" ON "payload"."_site_cookies_v" USING btree ("created_at");
  CREATE INDEX "_site_cookies_v_updated_at_idx" ON "payload"."_site_cookies_v" USING btree ("updated_at");
  CREATE INDEX "_site_cookies_v_latest_idx" ON "payload"."_site_cookies_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."site_cookies_cookies" CASCADE;
  DROP TABLE "payload"."site_cookies" CASCADE;
  DROP TABLE "payload"."_site_cookies_v_version_cookies" CASCADE;
  DROP TABLE "payload"."_site_cookies_v" CASCADE;
  DROP TYPE "payload"."enum_site_cookies_status";
  DROP TYPE "payload"."enum__site_cookies_v_version_status";`)
}
