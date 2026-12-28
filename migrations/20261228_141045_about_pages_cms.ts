import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum_about_timeline_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_timeline_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_legacy_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_legacy_v_version_status" AS ENUM('draft', 'published');
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/timeline' BEFORE 'about/vision-mission';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/legacy' BEFORE 'about/vision-mission';
  CREATE TABLE "payload"."about_rankings_awards_stats" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "value" varchar,
  "label" varchar,
  "sub" varchar,
  "item_id" varchar
  );
  CREATE TABLE "payload"."about_rankings_awards_awards" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "year" varchar,
  "title" varchar,
  "org" varchar,
  "item_id" varchar
  );
  CREATE TABLE "payload"."_about_rankings_awards_v_version_stats" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "value" varchar,
  "label" varchar,
  "sub" varchar,
  "item_id" varchar,
  "_uuid" varchar
  );
  CREATE TABLE "payload"."_about_rankings_awards_v_version_awards" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "year" varchar,
  "title" varchar,
  "org" varchar,
  "item_id" varchar,
  "_uuid" varchar
  );
  CREATE TABLE "payload"."about_timeline_milestones" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "year" varchar,
  "title" varchar,
  "description" varchar,
  "image" varchar,
  "item_id" varchar
  );
  CREATE TABLE "payload"."about_timeline" (
  "id" serial PRIMARY KEY NOT NULL,
  "_status" "payload"."enum_about_timeline_status" DEFAULT 'draft',
  "updated_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_timeline_v_version_milestones" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "year" varchar,
  "title" varchar,
  "description" varchar,
  "image" varchar,
  "item_id" varchar,
  "_uuid" varchar
  );
  CREATE TABLE "payload"."_about_timeline_v" (
  "id" serial PRIMARY KEY NOT NULL,
  "version__status" "payload"."enum__about_timeline_v_version_status" DEFAULT 'draft',
  "version_updated_at" timestamp(3) with time zone,
  "version_created_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "latest" boolean
  );
  CREATE TABLE "payload"."about_legacy_leaders" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "tag" varchar,
  "name" varchar,
  "role" varchar,
  "image" varchar,
  "message" varchar,
  "accent" varchar,
  "item_id" varchar
  );
  CREATE TABLE "payload"."about_legacy" (
  "id" serial PRIMARY KEY NOT NULL,
  "eyebrow" varchar DEFAULT 'People',
  "title_lead" varchar DEFAULT 'Leadership and',
  "title_accent" varchar DEFAULT 'governance.',
  "intro" varchar DEFAULT 'Meet the people who founded, lead and shape MLR Institute of Technology.',
  "_status" "payload"."enum_about_legacy_status" DEFAULT 'draft',
  "updated_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_legacy_v_version_leaders" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "tag" varchar,
  "name" varchar,
  "role" varchar,
  "image" varchar,
  "message" varchar,
  "accent" varchar,
  "item_id" varchar,
  "_uuid" varchar
  );
  CREATE TABLE "payload"."_about_legacy_v" (
  "id" serial PRIMARY KEY NOT NULL,
  "version_eyebrow" varchar DEFAULT 'People',
  "version_title_lead" varchar DEFAULT 'Leadership and',
  "version_title_accent" varchar DEFAULT 'governance.',
  "version_intro" varchar DEFAULT 'Meet the people who founded, lead and shape MLR Institute of Technology.',
  "version__status" "payload"."enum__about_legacy_v_version_status" DEFAULT 'draft',
  "version_updated_at" timestamp(3) with time zone,
  "version_created_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "latest" boolean
  );
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "title" varchar,
  "file" varchar,
  "item_id" varchar
  );
  "id" serial PRIMARY KEY NOT NULL,
  "eyebrow" varchar DEFAULT '09 · Downloads',
  "title_lead" varchar DEFAULT 'Forms and documents',
  "title_accent" varchar DEFAULT 'for researchers.',
  "intro" varchar DEFAULT 'Forms and policy documents with a download link are ready to open; for any other document, request it from the R&D Cell by writing to',
  "email" varchar DEFAULT 'deanresearch@mlrit.ac.in',
  "note" varchar DEFAULT 'Documents are dispatched within two working days of request.',
  "updated_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone
  );
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "title" varchar,
  "file" varchar,
  "item_id" varchar,
  "_uuid" varchar
  );
  "id" serial PRIMARY KEY NOT NULL,
  "version_eyebrow" varchar DEFAULT '09 · Downloads',
  "version_title_lead" varchar DEFAULT 'Forms and documents',
  "version_title_accent" varchar DEFAULT 'for researchers.',
  "version_intro" varchar DEFAULT 'Forms and policy documents with a download link are ready to open; for any other document, request it from the R&D Cell by writing to',
  "version_email" varchar DEFAULT 'deanresearch@mlrit.ac.in',
  "version_note" varchar DEFAULT 'Documents are dispatched within two working days of request.',
  "version_updated_at" timestamp(3) with time zone,
  "version_created_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "latest" boolean
  );
  ALTER TABLE "payload"."about_rankings_awards_stats" ADD CONSTRAINT "about_rankings_awards_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_rankings_awards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_rankings_awards_awards" ADD CONSTRAINT "about_rankings_awards_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_rankings_awards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_rankings_awards_v_version_stats" ADD CONSTRAINT "_about_rankings_awards_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_rankings_awards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_rankings_awards_v_version_awards" ADD CONSTRAINT "_about_rankings_awards_v_version_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_rankings_awards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_timeline_milestones" ADD CONSTRAINT "about_timeline_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_timeline_v_version_milestones" ADD CONSTRAINT "_about_timeline_v_version_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_timeline_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_legacy_leaders" ADD CONSTRAINT "about_legacy_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_legacy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_legacy_v_version_leaders" ADD CONSTRAINT "_about_legacy_v_version_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_legacy_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "about_rankings_awards_stats_order_idx" ON "payload"."about_rankings_awards_stats" USING btree ("_order");
  CREATE INDEX "about_rankings_awards_stats_parent_id_idx" ON "payload"."about_rankings_awards_stats" USING btree ("_parent_id");
  CREATE INDEX "about_rankings_awards_awards_order_idx" ON "payload"."about_rankings_awards_awards" USING btree ("_order");
  CREATE INDEX "about_rankings_awards_awards_parent_id_idx" ON "payload"."about_rankings_awards_awards" USING btree ("_parent_id");
  CREATE INDEX "_about_rankings_awards_v_version_stats_order_idx" ON "payload"."_about_rankings_awards_v_version_stats" USING btree ("_order");
  CREATE INDEX "_about_rankings_awards_v_version_stats_parent_id_idx" ON "payload"."_about_rankings_awards_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_about_rankings_awards_v_version_awards_order_idx" ON "payload"."_about_rankings_awards_v_version_awards" USING btree ("_order");
  CREATE INDEX "_about_rankings_awards_v_version_awards_parent_id_idx" ON "payload"."_about_rankings_awards_v_version_awards" USING btree ("_parent_id");
  CREATE INDEX "about_timeline_milestones_order_idx" ON "payload"."about_timeline_milestones" USING btree ("_order");
  CREATE INDEX "about_timeline_milestones_parent_id_idx" ON "payload"."about_timeline_milestones" USING btree ("_parent_id");
  CREATE INDEX "about_timeline__status_idx" ON "payload"."about_timeline" USING btree ("_status");
  CREATE INDEX "_about_timeline_v_version_milestones_order_idx" ON "payload"."_about_timeline_v_version_milestones" USING btree ("_order");
  CREATE INDEX "_about_timeline_v_version_milestones_parent_id_idx" ON "payload"."_about_timeline_v_version_milestones" USING btree ("_parent_id");
  CREATE INDEX "_about_timeline_v_version_version__status_idx" ON "payload"."_about_timeline_v" USING btree ("version__status");
  CREATE INDEX "_about_timeline_v_created_at_idx" ON "payload"."_about_timeline_v" USING btree ("created_at");
  CREATE INDEX "_about_timeline_v_updated_at_idx" ON "payload"."_about_timeline_v" USING btree ("updated_at");
  CREATE INDEX "_about_timeline_v_latest_idx" ON "payload"."_about_timeline_v" USING btree ("latest");
  CREATE INDEX "about_legacy_leaders_order_idx" ON "payload"."about_legacy_leaders" USING btree ("_order");
  CREATE INDEX "about_legacy_leaders_parent_id_idx" ON "payload"."about_legacy_leaders" USING btree ("_parent_id");
  CREATE INDEX "about_legacy__status_idx" ON "payload"."about_legacy" USING btree ("_status");
  CREATE INDEX "_about_legacy_v_version_leaders_order_idx" ON "payload"."_about_legacy_v_version_leaders" USING btree ("_order");
  CREATE INDEX "_about_legacy_v_version_leaders_parent_id_idx" ON "payload"."_about_legacy_v_version_leaders" USING btree ("_parent_id");
  CREATE INDEX "_about_legacy_v_version_version__status_idx" ON "payload"."_about_legacy_v" USING btree ("version__status");
  CREATE INDEX "_about_legacy_v_created_at_idx" ON "payload"."_about_legacy_v" USING btree ("created_at");
  CREATE INDEX "_about_legacy_v_updated_at_idx" ON "payload"."_about_legacy_v" USING btree ("updated_at");
  CREATE INDEX "_about_legacy_v_latest_idx" ON "payload"."_about_legacy_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."about_rankings_awards_stats" CASCADE;
  DROP TABLE "payload"."about_rankings_awards_awards" CASCADE;
  DROP TABLE "payload"."_about_rankings_awards_v_version_stats" CASCADE;
  DROP TABLE "payload"."_about_rankings_awards_v_version_awards" CASCADE;
  DROP TABLE "payload"."about_timeline_milestones" CASCADE;
  DROP TABLE "payload"."about_timeline" CASCADE;
  DROP TABLE "payload"."_about_timeline_v_version_milestones" CASCADE;
  DROP TABLE "payload"."_about_timeline_v" CASCADE;
  DROP TABLE "payload"."about_legacy_leaders" CASCADE;
  DROP TABLE "payload"."about_legacy" CASCADE;
  DROP TABLE "payload"."_about_legacy_v_version_leaders" CASCADE;
  DROP TABLE "payload"."_about_legacy_v" CASCADE;
  DROP TYPE "payload"."enum_about_timeline_status";
  DROP TYPE "payload"."enum__about_timeline_v_version_status";
  DROP TYPE "payload"."enum_about_legacy_status";
  DROP TYPE "payload"."enum__about_legacy_v_version_status";`)
}
