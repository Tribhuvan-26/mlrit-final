import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Tables for every page section. Only adds. Split in parts, each in its own
 * transaction: all of it at once needs more locks than the live database has.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum_iqac_policies_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_disclosures_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__academics_quick_nav_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_quick_nav_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_committees_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_scholars_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_doctoral_faculty_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_examinations_menu_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_campus_transport_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_list_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_memories_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_came_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_ewb_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_scope_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_robotics_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__student_life_sports_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_profile_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_labs_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_achievements_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_publications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_subjects_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_curriculum_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_documents_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_aiml_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_eee_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_quick_nav_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_chatbot_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_search_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_not_found_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_admissions_fee_structure_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__campus_sports_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_campus_cafeteria_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."_home_placements_v_version_featured_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_best_practices_v_version_practice_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_reports_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_iqac_nba_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"val" varchar,
  	"sub" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_citizen_charter_service_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"service" varchar,
  	"description" varchar,
  	"timeline" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_coe_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."site_footer_useful_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_about_overview_v_version_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."academics_overview_framework_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_b_category_v_version_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_fees_v_version_fee_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"title" varchar,
  	"via" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_campus_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_poster_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_facilities_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"title" varchar,
  	"sub" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_campus_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_safety_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"points" varchar,
  	"links" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_facilities_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_closing_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_recent_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"meta" varchar,
  	"img" varchar,
  	"href" varchar,
  	"dek" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_issue_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"meta" varchar,
  	"img" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_pg_v_version_specialisations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_downloads_v_version_policy_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_notifications_v_version_notification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"category" varchar,
  	"date" varchar,
  	"is_new" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_regulations_regulation_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"title" varchar,
  	"years" varchar,
  	"status" varchar,
  	"summary" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_student_verifications_v_version_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_composition_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"name" varchar,
  	"designation" varchar,
  	"role" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_placements_drives_v_version_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_industry_readiness_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_overview_explore_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"desc" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_overview_memory_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"alt" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_overview_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_overview_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_schedules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"rounds" varchar,
  	"note" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_phone_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_b_category_eligibility" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_support_enquiry_phones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_support_v_version_help_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"sub" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_by_degree_v_version_programmes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"abbreviation" varchar,
  	"name" varchar,
  	"seats" numeric,
  	"duration" varchar,
  	"description" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_syllabus_full_syllabuses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"department" varchar,
  	"heading" varchar,
  	"title" varchar,
  	"details" varchar,
  	"file" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_alumni_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_placements_alumni_v_version_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"country" varchar,
  	"company" varchar,
  	"location" varchar,
  	"role" varchar,
  	"package" varchar,
  	"logo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."site_research_profile_browse_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_policies_ragging_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_policies_v_version_ragging_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_policies_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_policies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'IQAC',
  	"header_title" varchar DEFAULT 'Policies',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'Institutional policies governing admission, examination, research, intellectual property, consultancy and student welfare.',
  	"heading" varchar DEFAULT 'Policy Documents',
  	"intro" varchar DEFAULT 'Download institutional policy documents by area.',
  	"open_label" varchar DEFAULT 'Open →',
  	"_status" "payload"."enum_iqac_policies_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_disclosures_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_disclosures_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'Governance',
  	"version_header_title" varchar DEFAULT 'Mandatory Disclosures',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'AICTE mandatory disclosure documents and institutional publications, published year-wise.',
  	"version_heading" varchar DEFAULT 'Disclosure Documents',
  	"version_intro" varchar DEFAULT 'Official disclosure filings hosted on the institutional file server.',
  	"version_open_label" varchar DEFAULT 'Open →',
  	"version__status" "payload"."enum__about_disclosures_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_academics_quick_nav_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_academics_quick_nav_v_version_section_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"anchor" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_academics_quick_nav_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__academics_quick_nav_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_quick_nav_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_quick_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_research_quick_nav_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_committees_v_version_committees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"description" varchar,
  	"duties" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_committees_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT '03 · Committees',
  	"version_title_lead" varchar DEFAULT 'Research is guided by',
  	"version_title_accent" varchar DEFAULT 'two committees.',
  	"version_intro" varchar DEFAULT 'The Research Advisory Committee and the Research Ethics Committee together set the direction, review quality, and uphold standards for all research activity at MLRIT.',
  	"version__status" "payload"."enum__research_committees_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_scholars_v_version_b4_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_scholars_v_version_b4_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"c4" varchar,
  	"c5" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_scholars_v_version_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_scholars_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'About the Cohort',
  	"version_b1_title" varchar DEFAULT 'Doctoral research',
  	"version_b1_italic" varchar DEFAULT 'at MLRIT.',
  	"version_b2_text" varchar DEFAULT 'Scholars enrol under JNTU Hyderabad’s Ph.D. regulations, collaborating with recognised supervisors across six departments: CSE, ECE, Mechanical, Electrical and Electronics, Management Studies, and Humanities and Sciences.',
  	"version_b3_text" varchar DEFAULT 'The R&D Cell manages progress via annual seminars, supports thesis submissions, and provides travel grants for scholars to attend international conferences.',
  	"version_b4_caption" varchar DEFAULT 'Department-wise distribution of registered research scholars.',
  	"version_b5_eyebrow" varchar DEFAULT 'Joining as a Scholar',
  	"version_b5_title" varchar DEFAULT 'What it takes',
  	"version_b5_italic" varchar DEFAULT 'to enrol.',
  	"version__status" "payload"."enum__research_scholars_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_doctoral_faculty_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_doctoral_faculty_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_doctoral_faculty_v_version_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_doctoral_faculty_v_version_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_doctoral_faculty_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'CSE',
  	"version_b1_title" varchar DEFAULT 'Computer Science',
  	"version_b1_italic" varchar DEFAULT '& Engineering',
  	"version_b3_eyebrow" varchar DEFAULT 'ECE',
  	"version_b3_title" varchar DEFAULT 'Electronics &',
  	"version_b3_italic" varchar DEFAULT 'Communication',
  	"version_b5_eyebrow" varchar DEFAULT 'Mechanical',
  	"version_b5_title" varchar DEFAULT 'Mechanical',
  	"version_b5_italic" varchar DEFAULT 'Engineering',
  	"version_b7_eyebrow" varchar DEFAULT 'EEE · MBA · H&S',
  	"version_b7_title" varchar DEFAULT 'Other',
  	"version_b7_italic" varchar DEFAULT 'departments',
  	"version__status" "payload"."enum__research_doctoral_faculty_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."examinations_menu_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_menu" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_examinations_menu_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."campus_transport_incharges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_transport_routes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route_number" numeric,
  	"stops" varchar,
  	"incharge_name" varchar,
  	"incharge_contact" varchar,
  	"driver_name" varchar,
  	"driver_contact" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_transport" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Campus Transport',
  	"title" varchar DEFAULT 'College Bus Routes',
  	"title_italic" varchar DEFAULT '27 routes, Hyderabad to Dundigal',
  	"intro" varchar DEFAULT 'Institute-operated bus services connecting Hyderabad, Secunderabad and Sangareddy to the MLRIT campus at Dundigal. Find the bus that passes your area, preview its path on the map and call the route incharge directly.',
  	"search_placeholder" varchar DEFAULT 'Search your area or stop, e.g. Miyapur',
  	"route_count" varchar DEFAULT '{shown} of {total} routes',
  	"no_results" varchar DEFAULT 'No route stops at “{search}”. Try an area name such as Miyapur, Uppal or Ameerpet.',
  	"via_label" varchar DEFAULT 'via',
  	"route_label" varchar DEFAULT 'Route',
  	"destination" varchar DEFAULT 'MLRIT',
  	"stop_count" varchar DEFAULT '{count} stops',
  	"distance" varchar DEFAULT 'approx. {km} km by road',
  	"incharge_label" varchar DEFAULT 'Route Incharge',
  	"driver_label" varchar DEFAULT 'Driver',
  	"map_note" varchar DEFAULT 'The map is an animated preview of the route, not live GPS tracking. Stop positions are approximate — for pick-up timings, call the route incharge.',
  	"map_unavailable" varchar DEFAULT 'Map unavailable for this route.',
  	"map_follow" varchar DEFAULT 'Follow',
  	"map_free" varchar DEFAULT 'Free',
  	"map_overview" varchar DEFAULT 'Overview',
  	"map_starts_at" varchar DEFAULT 'Starts at',
  	"map_passed" varchar DEFAULT 'Passed',
  	"map_arrived" varchar DEFAULT 'Arrived',
  	"map_now" varchar DEFAULT 'Now',
  	"incharges_heading" varchar DEFAULT 'Transport Incharges',
  	"incharges_label" varchar DEFAULT 'Transport Incharge',
  	"footnote" varchar DEFAULT 'Routes and contacts verified from mlrit.ac.in/campus-life/transport-facility/ · Confirm current details with the transport office.',
  	"_status" "payload"."enum_campus_transport_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_list_v_version_clubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"name" varchar,
  	"short_name" varchar,
  	"category" varchar,
  	"description" varchar,
  	"image" varchar,
  	"has_page" varchar,
  	"logo" varchar,
  	"tagline" varchar,
  	"members" varchar,
  	"faculty_coordinator" varchar,
  	"student_lead" varchar,
  	"what" varchar,
  	"why" varchar,
  	"recognition" varchar,
  	"join_link" varchar,
  	"instagram_link" varchar,
  	"linkedin_link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_list_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__clubs_list_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_memories_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"image" varchar,
  	"alt" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_memories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_clubs_memories_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."clubs_came_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_came_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_came_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"video" varchar,
  	"image" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_came_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_came" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/came-hero.mp4',
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · CAME · Creating Aspirations for Meeting Elevation',
  	"scroll_label" varchar DEFAULT 'Scroll',
  	"quote" varchar DEFAULT 'Not every skill that matters fits in a lecture hall.',
  	"quote_eyebrow" varchar DEFAULT 'CAME · MLRIT',
  	"about_heading" varchar DEFAULT 'What is CAME?',
  	"about_text" varchar DEFAULT 'CAME — Creating Aspirations for Meeting Elevation — is the cultural and student engagement platform of MLR Institute of Technology, dedicated to enriching campus life through creativity, cultural expression, and active student participation. The club provides students with opportunities to showcase and develop their talents across dance, music, drama and skits, anchoring, cultural presentations, and event coordination. CAME plays an active role in the planning and execution of major institutional programmes, cultural celebrations, awareness initiatives, national events, and student-centric activities.',
  	"how_eyebrow" varchar DEFAULT 'How it works',
  	"how_heading" varchar DEFAULT 'Four domains. One stage.',
  	"book_mark" varchar DEFAULT 'CAME · MLRIT',
  	"cover_title" varchar DEFAULT 'What
  We Do?',
  	"cover_text" varchar DEFAULT 'Four domains of cultural action — from stage performances to institutional ceremonies.',
  	"open_hint" varchar DEFAULT 'Click to open',
  	"prev_hint" varchar DEFAULT '← prev',
  	"next_hint" varchar DEFAULT 'next →',
  	"close_hint" varchar DEFAULT 'close →',
  	"collection_number" varchar DEFAULT '02',
  	"collection_heading" varchar DEFAULT 'Collection',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Moments from CAME',
  	"memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"_status" "payload"."enum_clubs_came_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_ewb_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_ewb_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_ewb_v_version_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_ewb_v_version_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_ewb_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/ewb-hero.mp4',
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · EWB-IUCEE-IEEE · Student Chapter',
  	"version_scroll_label" varchar DEFAULT 'Scroll',
  	"version_quote" varchar DEFAULT 'Engineering Ideas. Empowering Communities. Creating Change.',
  	"version_quote_eyebrow" varchar DEFAULT 'EWB · IUCEE · IEEE · MLRIT',
  	"version_about_heading" varchar DEFAULT 'What is EWB?',
  	"version_about_text" varchar DEFAULT 'The EWB-IUCEE-IEEE MLRIT Student Chapter began in 2016 as IUCEE-SPEED, a student-driven platform for learning beyond the classroom. In 2020 it evolved into the EWB-IUCEE Chapter focused on UN Sustainable Development Goals, sustainability, and community-oriented engineering. In 2024, the chapter collaborated with the IEEE Student Branch, expanding into technical events, innovation, and industry interactions. Today it is a student-led platform that transforms ideas into action through design thinking, entrepreneurship, sustainability initiatives, and technical learning.',
  	"version_how_eyebrow" varchar DEFAULT 'How it works',
  	"version_how_heading" varchar DEFAULT 'Four domains. One chapter.',
  	"version_book_mark" varchar DEFAULT 'EWB · MLRIT',
  	"version_cover_title" varchar DEFAULT 'What
  We Do?',
  	"version_cover_text" varchar DEFAULT 'Four domains of sustainable engineering — from real-world builds to global networks.',
  	"version_open_hint" varchar DEFAULT 'Click to open',
  	"version_prev_hint" varchar DEFAULT '← prev',
  	"version_next_hint" varchar DEFAULT 'next →',
  	"version_close_hint" varchar DEFAULT 'close →',
  	"version_collection_number" varchar DEFAULT '02',
  	"version_collection_heading" varchar DEFAULT 'Collection',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from EWB',
  	"version_memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"version__status" "payload"."enum__clubs_ewb_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_clubs_scope_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_scope_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_scope_v_version_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_scope_v_version_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_scope_v_version_tool_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_scope_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/scope-hero.mp4',
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · SCOPE · School of Programming Excellence',
  	"version_scroll_label" varchar DEFAULT 'Scroll',
  	"version_quote" varchar DEFAULT 'We don''t just run events. We build platforms.',
  	"version_quote_eyebrow" varchar DEFAULT 'SCOPE · MLRIT',
  	"version_about_heading" varchar DEFAULT 'What is SCOPE?',
  	"version_about_text" varchar DEFAULT 'SCOPE Club is a student-led technical community at MLR Institute of Technology, built around coding, curiosity, problem-solving, and learning by doing. It goes beyond classroom learning — connecting students with peers and mentors across AI, open source, web & app development, game development, and other emerging technologies, and giving them an official platform for guidance, networking, and growth beyond campus boundaries.',
  	"version_how_eyebrow" varchar DEFAULT 'How it works',
  	"version_how_heading" varchar DEFAULT 'Six domains. One community.',
  	"version_book_mark" varchar DEFAULT 'SCOPE · MLRIT',
  	"version_cover_title" varchar DEFAULT 'What
  We Do?',
  	"version_cover_text" varchar DEFAULT 'Six domains of technical learning — from workshops to career exposure.',
  	"version_open_hint" varchar DEFAULT 'Click to open',
  	"version_prev_hint" varchar DEFAULT '← prev',
  	"version_next_hint" varchar DEFAULT 'next →',
  	"version_close_hint" varchar DEFAULT 'close →',
  	"version_collection_number" varchar DEFAULT '02',
  	"version_collection_heading" varchar DEFAULT 'Collection',
  	"version_recap_label" varchar DEFAULT 'View recap ↗',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from Zenith',
  	"version_memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"version_tool_eyebrow" varchar DEFAULT 'What SCOPE Built',
  	"version_tool_name" varchar DEFAULT 'CodeStats',
  	"version_tool_tagline" varchar DEFAULT 'Sharpen every line of code.',
  	"version_tool_text" varchar DEFAULT 'CodeStats is an in-house coding assessment platform built by SCOPE Club for MLR Institute of Technology. Students take coding assessments, join cohorts, practice in the arena, and track how their coding performance improves over time — exclusively for the MLRIT community, with dashboards for scheduling assessments, managing cohorts, and reviewing every submission.',
  	"version_tool_button" varchar DEFAULT 'Visit CodeStats ↗',
  	"version_tool_link" varchar DEFAULT 'https://scope.mlrit.ac.in/',
  	"version__status" "payload"."enum__clubs_scope_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_objectives" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_collaborations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"full_name" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"type" varchar,
  	"date" varchar,
  	"description" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v_version_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_robotics_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_instagram_link" varchar DEFAULT 'https://www.instagram.com/mlrit_robotic_club/',
  	"version_linkedin_link" varchar DEFAULT 'https://www.linkedin.com/company/mlrit_robotic_club/',
  	"version_hero_image" varchar DEFAULT '/images/clubs/robotics-hero.png',
  	"version_logo" varchar DEFAULT '/images/clubs/robotics-logo.png',
  	"version_hero_title" varchar DEFAULT 'ROBOTICS',
  	"version_hero_title_accent" varchar DEFAULT 'CLUB',
  	"version_hero_tagline" varchar DEFAULT 'ECE Department · MLR Institute of Technology',
  	"version_follow_button" varchar DEFAULT 'Follow on Instagram',
  	"version_floating_button" varchar DEFAULT 'Robotics Club',
  	"version_about_eyebrow" varchar DEFAULT 'About the Club',
  	"version_about_heading" varchar DEFAULT 'What is the',
  	"version_about_heading_accent" varchar DEFAULT 'Robotics Club?',
  	"version_about" varchar DEFAULT 'The Robotics Club is a platform for students to explore emerging technologies and transform their ideas into practical engineering solutions. Through workshops, projects, competitions, and collaborations, the club prepares students to address real-world engineering challenges.',
  	"version_tagline" varchar DEFAULT 'Passionate innovators exploring Robotics, AI, Embedded Systems, and Automation through hands-on learning.',
  	"version_objectives_heading" varchar DEFAULT 'Key Objectives',
  	"version_collaborations_heading" varchar DEFAULT 'Collaborations',
  	"version_achievements_heading" varchar DEFAULT 'Achievements &',
  	"version_achievements_heading_accent" varchar DEFAULT 'Recognition',
  	"version_activities_eyebrow" varchar DEFAULT 'What We Do',
  	"version_activities_heading" varchar DEFAULT 'Build. Compete.',
  	"version_activities_heading_accent" varchar DEFAULT 'Innovate.',
  	"version_projects_heading" varchar DEFAULT 'Notable Projects',
  	"version_events_eyebrow" varchar DEFAULT 'Events',
  	"version_events_heading" varchar DEFAULT 'Our Flagship',
  	"version_events_heading_accent" varchar DEFAULT 'Events',
  	"version_events_note" varchar DEFAULT 'Academic Year 2026–2027 · Tentative schedule subject to change',
  	"version_view_featured_label" varchar DEFAULT 'View Event',
  	"version_view_label" varchar DEFAULT 'View',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Built together.',
  	"version_memory_heading_accent" varchar DEFAULT 'Remembered always.',
  	"version_closing_eyebrow" varchar DEFAULT 'Connect with us',
  	"version_closing_heading" varchar DEFAULT 'Curious about',
  	"version_closing_heading_accent" varchar DEFAULT 'Robotics?',
  	"version_closing_text" varchar DEFAULT 'Join a club meeting, follow us on Instagram, or walk up to the ECE labs. Everyone is welcome — first year or final year.',
  	"version_instagram_button" varchar DEFAULT 'Instagram',
  	"version_linkedin_button" varchar DEFAULT 'LinkedIn',
  	"version_all_clubs_button" varchar DEFAULT 'All Clubs & Societies',
  	"version__status" "payload"."enum__clubs_robotics_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_hero_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_motto_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_legacy_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_sports" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"facility" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_more_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sport" varchar,
  	"image" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_quota_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_quota_docs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"file" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_trainers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_accolades" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"sport" varchar,
  	"level" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v_version_closing_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_sports_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/sports.mp4',
  	"version_hero_title" varchar DEFAULT 'Sports at MLRIT',
  	"version_hero_tagline" varchar DEFAULT '12 disciplines · Floodlit cricket · Champions since 2005',
  	"version_hero_button" varchar DEFAULT 'Virtual Tour',
  	"version_hero_button_link" varchar DEFAULT '/student-life/discover-mlr',
  	"version_goal_label" varchar DEFAULT 'Goal',
  	"version_goal_title" varchar DEFAULT 'Sportsmanship & Teamwork',
  	"version_goal_text" varchar DEFAULT 'To inculcate the spirit of sportsmanship and teamwork among the students of MLR Institute of Technology.',
  	"version_motto_label" varchar DEFAULT 'Motto',
  	"version_legacy_label" varchar DEFAULT 'Our Legacy',
  	"version_sports_label" varchar DEFAULT 'Sports Offered',
  	"version_sports_heading" varchar DEFAULT '12 disciplines.',
  	"version_sports_italic" varchar DEFAULT 'One campus.',
  	"version_view_photos" varchar DEFAULT 'View photos',
  	"version_gallery_title_end" varchar DEFAULT 'Facilities',
  	"version_quota_label" varchar DEFAULT 'Sports Quota',
  	"version_quota_heading" varchar DEFAULT 'Seats reserved for',
  	"version_quota_italic" varchar DEFAULT 'athletes.',
  	"version_doc_view_label" varchar DEFAULT 'View',
  	"version_doc_download_label" varchar DEFAULT 'PDF',
  	"version_trainers_label" varchar DEFAULT 'Coaching Staff',
  	"version_trainers_heading" varchar DEFAULT 'The people who',
  	"version_trainers_italic" varchar DEFAULT 'build champions.',
  	"version_accolades_label" varchar DEFAULT 'Sports Accolades',
  	"version_accolades_heading" varchar DEFAULT 'Our athletes.',
  	"version_accolades_italic" varchar DEFAULT 'Our pride.',
  	"version_trophy_image" varchar DEFAULT '/images/sports/trophy-cabinet.png',
  	"version_trophy_alt" varchar DEFAULT 'MLRIT trophy cabinet — decades of sports achievements',
  	"version_closing_quote" varchar DEFAULT 'The discipline, focus, and resilience you build on the field follow you into every career you choose.',
  	"version__status" "payload"."enum__student_life_sports_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_departments_profile_v_version_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"code" varchar,
  	"name" varchar,
  	"short_name" varchar,
  	"degree" varchar,
  	"duration" varchar,
  	"level" varchar,
  	"tagline" varchar,
  	"introduction" varchar,
  	"vision" varchar,
  	"mission" varchar,
  	"teaching_methodology" varchar,
  	"history" varchar,
  	"hod_name" varchar,
  	"hod_title" varchar,
  	"hod_message" varchar,
  	"hod2_message" varchar,
  	"placement_note" varchar,
  	"publications_note" varchar,
  	"internship_note" varchar,
  	"mou_note" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_profile_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_profile_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_labs_labs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"desc" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_labs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_labs_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_achievements_v_version_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"title" varchar,
  	"desc" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_achievements_v_version_roll_of_honour" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"year" varchar,
  	"name" varchar,
  	"achievement" varchar,
  	"score" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_achievements_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_achievements_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_departments_publications_v_version_publications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"title" varchar,
  	"authors" varchar,
  	"journal" varchar,
  	"year" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_publications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_publications_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_subjects_subjects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"faculty" varchar,
  	"subject" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_subjects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_subjects_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_curriculum_v_version_branches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"code" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_curriculum_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar DEFAULT 'Curriculum',
  	"version_pdfs_heading" varchar DEFAULT 'Syllabus PDFs',
  	"version_pdfs_empty" varchar DEFAULT 'Complete syllabus PDFs for this programme will be published here soon.',
  	"version_complete_syllabus" varchar DEFAULT '{regulation} Complete Syllabus',
  	"version_view" varchar DEFAULT 'View',
  	"version_download" varchar DEFAULT 'Download',
  	"version_catalog_heading" varchar DEFAULT 'Online Course Catalog',
  	"version_catalog_title" varchar DEFAULT '{regulation} Course Catalog',
  	"version_catalog_meta" varchar DEFAULT '{regulation} · all semesters',
  	"version_catalog_open" varchar DEFAULT 'Open ↗',
  	"version_subjects_heading" varchar DEFAULT 'Subject-wise Syllabus',
  	"version_subjects_empty" varchar DEFAULT 'Subject-wise data for {regulation} hasn''t been published yet.',
  	"version_year_semester" varchar DEFAULT 'Year {year} · Semester {semester}',
  	"version_semester_title" varchar DEFAULT 'Semester {semester}',
  	"version_code_column" varchar DEFAULT 'Code',
  	"version_subject_column" varchar DEFAULT 'Subject',
  	"version_pdf_column" varchar DEFAULT 'PDF',
  	"version_view_subject" varchar DEFAULT 'View ↗',
  	"version_first_year_intro" varchar DEFAULT 'Every B.Tech branch shares a common first year — mathematics, sciences, programming and communication — delivered by the Department of Humanities and Sciences. Select a branch below to view its Year 1 syllabus.',
  	"version_branch_heading" varchar DEFAULT 'Branch',
  	"version_showing_before" varchar DEFAULT 'Showing Year 1 of the',
  	"version_showing_after" varchar DEFAULT 'syllabus.',
  	"version_first_year_pdf_title" varchar DEFAULT '{branch} Complete Syllabus',
  	"version_first_year_pdf_meta" varchar DEFAULT 'Full 4-year programme document',
  	"version_first_year_heading" varchar DEFAULT 'Year 1 — Subject-wise Syllabus',
  	"version_mba_heading" varchar DEFAULT 'Syllabus',
  	"version_mba_title" varchar DEFAULT 'MBA R25 Syllabus',
  	"version_mba_meta" varchar DEFAULT '2025 regulation · Word document',
  	"version_mba_file" varchar DEFAULT '/syllabus/mba-r25-syllabus.docx',
  	"version__status" "payload"."enum__departments_curriculum_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_documents_regulations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"slug" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."syllabus_documents_complete_pdfs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"regulation" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."syllabus_documents_fallback_pdfs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"regulation" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."syllabus_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_documents_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."syllabus_aiml_courses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"semester" numeric,
  	"code" varchar,
  	"title" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."syllabus_aiml_older_courses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"semester" numeric,
  	"code" varchar,
  	"title" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."syllabus_aiml" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_aiml_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_eee_v_version_courses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"semester" numeric,
  	"code" varchar,
  	"title" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_syllabus_eee_v_version_older_courses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"semester" numeric,
  	"code" varchar,
  	"title" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_syllabus_eee_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_eee_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."about_quick_nav_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_quick_nav_jump_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"label" varchar,
  	"anchor" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_quick_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_about_quick_nav_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_site_chatbot_v_version_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_chatbot_v_version_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"topic" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_chatbot_v_version_page_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"topic" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_chatbot_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar DEFAULT 'MLRIT Assistant',
  	"version_tagline" varchar DEFAULT 'Your Digital Campus Assistant',
  	"version_emblem" varchar DEFAULT '/assets/mlrit-emblem.png',
  	"version_greeting" varchar DEFAULT 'I''m **MLRIT Assistant**. How can I help you?',
  	"version_placeholder" varchar DEFAULT 'Ask about MLRIT…',
  	"version_disclaimer" varchar DEFAULT 'MLRIT Assistant may occasionally make mistakes',
  	"version_shortcut_lead" varchar DEFAULT 'Press',
  	"version_shortcut_tail" varchar DEFAULT 'to toggle',
  	"version_unavailable" varchar DEFAULT 'MLRIT Assistant is currently unavailable. Please try again shortly.',
  	"version_retry_label" varchar DEFAULT 'Retry',
  	"version_new_message_label" varchar DEFAULT 'New message',
  	"version_view_prefix" varchar DEFAULT 'View',
  	"version_view_page" varchar DEFAULT 'View Page',
  	"version_view_department" varchar DEFAULT 'View Department',
  	"version_view_faculty" varchar DEFAULT 'View Faculty Profile',
  	"version_faculty_label" varchar DEFAULT 'Faculty',
  	"version_labs_label" varchar DEFAULT 'Laboratories',
  	"version__status" "payload"."enum__site_chatbot_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_site_search_v_version_suggestions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_search_v_version_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_search_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_placeholder" varchar DEFAULT 'Search pages, departments, news…',
  	"version_filter_all" varchar DEFAULT 'All',
  	"version_filter_pages" varchar DEFAULT 'Pages',
  	"version_filter_departments" varchar DEFAULT 'Depts',
  	"version_filter_faculty" varchar DEFAULT 'Faculty',
  	"version_filter_labs" varchar DEFAULT 'Labs',
  	"version_filter_news" varchar DEFAULT 'News',
  	"version_result_singular" varchar DEFAULT 'result',
  	"version_result_plural" varchar DEFAULT 'results',
  	"version_empty_title" varchar DEFAULT 'No results found',
  	"version_empty_text" varchar DEFAULT 'No matches for',
  	"version_suggestions_title" varchar DEFAULT 'Try searching for',
  	"version_quick_links_title" varchar DEFAULT 'Quick Links',
  	"version_tip_lead" varchar DEFAULT 'Use',
  	"version_tip_navigate" varchar DEFAULT 'to navigate,',
  	"version_tip_open" varchar DEFAULT 'to open,',
  	"version_tip_close" varchar DEFAULT 'to close',
  	"version__status" "payload"."enum__site_search_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_site_not_found_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_code" varchar DEFAULT '404',
  	"version_title" varchar DEFAULT 'Page not found',
  	"version_message" varchar DEFAULT 'The page you''re looking for doesn''t exist or has been moved.',
  	"version_button_label" varchar DEFAULT 'Go home',
  	"version_button_href" varchar DEFAULT '/',
  	"version__status" "payload"."enum__site_not_found_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."admissions_fee_structure_b2_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fee_structure_b2_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fee_structure_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fee_structure_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fee_structure" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'Fees shown are for AY 2025–26 as published on the official MLRIT admissions page. Convener-quota and management-quota fees are the same for the current academic year. Fees are subject to revision by the Telangana Fee Regulation Committee (TSFRC) / APSCHE.',
  	"b2_caption" varchar DEFAULT 'Annual fee structure — AY 2025–26 (Source: mlrit.ac.in/admissions/)',
  	"b3_title" varchar DEFAULT 'What the fee covers',
  	"b4_title" varchar DEFAULT 'Payment modes',
  	"b5_label" varchar DEFAULT 'View fee structure →',
  	"b5_href" varchar DEFAULT '/admissions/fees',
  	"_status" "payload"."enum_admissions_fee_structure_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b11_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b13_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v_version_b15_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_sports_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'Sports play an important role in shaping the personality and fitness of every MLRIT student. Since its founding in 2005, the institute has fielded undisputed champions in volleyball, badminton, kabaddi, basketball and cricket — backed by sporting environments built to global standards.',
  	"version_b2_text" varchar DEFAULT 'A world-class indoor stadium spans more than 26,000 sq. ft. across two floors, with a gallery seating up to 1,000 people. It houses 10 badminton courts, a table-tennis hall with 20 tables, and a fully-equipped gym with modern strength equipment. The same stadium makes room for 4 snooker tables, space for 6+ carom boards, a squash court, a dedicated fencing hall, and Zumba and meditation halls — plus guest accommodation across 32 rooms.',
  	"version_b3_text" varchar DEFAULT 'Outdoors, MLRIT fields two volleyball courts, a throwball court, a basketball court, two kabaddi courts, a kho-kho field, a football field and an athletic track. The dedicated cricket ground is equipped with four floodlights delivering 77,000 watts of lighting, enabling matches to continue after dark.',
  	"version_b6_eyebrow" varchar DEFAULT 'Facilities',
  	"version_b6_title" varchar DEFAULT 'Sports offered',
  	"version_b6_italic" varchar DEFAULT 'at MLRIT.',
  	"version_b7_video" varchar DEFAULT '/videos/sports.mp4',
  	"version_b8_eyebrow" varchar DEFAULT 'Coaching Staff',
  	"version_b8_title" varchar DEFAULT 'Sports',
  	"version_b8_italic" varchar DEFAULT 'trainers.',
  	"version_b10_eyebrow" varchar DEFAULT 'Sports Accolades',
  	"version_b10_title" varchar DEFAULT 'Champions',
  	"version_b10_italic" varchar DEFAULT 'in the making.',
  	"version_b12_eyebrow" varchar DEFAULT 'Sports Quota',
  	"version_b12_title" varchar DEFAULT 'Seats reserved for',
  	"version_b12_italic" varchar DEFAULT 'athletes.',
  	"version_b14_eyebrow" varchar DEFAULT 'Sports Life',
  	"version_b14_title" varchar DEFAULT 'Activities &',
  	"version_b14_italic" varchar DEFAULT 'benefits.',
  	"version_b16_text" varchar DEFAULT 'Every academic year, MLRIT publishes a consolidated sports-achievements record spanning inter-university, state, national and international-level results across every sport the institute fields teams in.',
  	"version_b17_label" varchar DEFAULT 'Explore Clubs & Societies →',
  	"version_b17_href" varchar DEFAULT '/campus/clubs',
  	"version__status" "payload"."enum__campus_sports_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."campus_cafeteria_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_cafeteria" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'MLRIT runs a central cafeteria and multiple food courts across the campus. Menus rotate weekly and span South Indian, North Indian, Chinese and continental cuisines — at student-friendly prices.',
  	"b2_title" varchar DEFAULT 'Highlights',
  	"_status" "payload"."enum_campus_cafeteria_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  ALTER TABLE "payload"."_home_placements_v_version_featured_points" ADD CONSTRAINT "_home_placements_v_version_featured_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_placements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_best_practices_v_version_practice_cards" ADD CONSTRAINT "_iqac_best_practices_v_version_practice_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_best_practices_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_reports_links" ADD CONSTRAINT "iqac_reports_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_nba_v_version_facts" ADD CONSTRAINT "_iqac_nba_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_nba_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_citizen_charter_service_list" ADD CONSTRAINT "examinations_citizen_charter_service_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_citizen_charter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_coe_v_version_facts" ADD CONSTRAINT "_examinations_coe_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_coe_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_footer_useful_links" ADD CONSTRAINT "site_footer_useful_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_overview_v_version_pillars" ADD CONSTRAINT "_about_overview_v_version_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."academics_overview_framework_cards" ADD CONSTRAINT "academics_overview_framework_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."academics_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_b_category_v_version_info_cards" ADD CONSTRAINT "_admissions_b_category_v_version_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_b_category_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fees_v_version_fee_cards" ADD CONSTRAINT "_admissions_fees_v_version_fee_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_campus_gallery" ADD CONSTRAINT "admissions_why_mlrit_campus_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_poster_facts" ADD CONSTRAINT "admissions_why_mlrit_poster_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_facilities_cards" ADD CONSTRAINT "admissions_why_mlrit_facilities_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_campus_stats" ADD CONSTRAINT "_admissions_why_mlrit_v_version_campus_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_safety_cards" ADD CONSTRAINT "_admissions_why_mlrit_v_version_safety_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_facilities_points" ADD CONSTRAINT "_admissions_why_mlrit_v_version_facilities_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_closing_links" ADD CONSTRAINT "_admissions_why_mlrit_v_version_closing_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_recent_stories" ADD CONSTRAINT "chronicles_overview_recent_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_menu" ADD CONSTRAINT "_chronicles_overview_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_issue_stories" ADD CONSTRAINT "_chronicles_overview_v_version_issue_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_pg_v_version_specialisations" ADD CONSTRAINT "_departments_pg_v_version_specialisations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_pg_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_downloads_v_version_policy_list" ADD CONSTRAINT "_examinations_downloads_v_version_policy_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_downloads_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_notifications_v_version_notification_list" ADD CONSTRAINT "_examinations_notifications_v_version_notification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_notifications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_regulations_regulation_list" ADD CONSTRAINT "examinations_regulations_regulation_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_regulations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_student_verifications_v_version_use_cases" ADD CONSTRAINT "_examinations_student_verifications_v_version_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_student_verifications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_composition_members" ADD CONSTRAINT "iqac_composition_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_composition"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_drives_v_version_photos" ADD CONSTRAINT "_placements_drives_v_version_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_drives_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_industry_readiness_modules" ADD CONSTRAINT "placements_industry_readiness_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_industry_readiness"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_overview_explore_cards" ADD CONSTRAINT "placements_overview_explore_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_overview_memory_photos" ADD CONSTRAINT "student_life_overview_memory_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_overview_steps" ADD CONSTRAINT "admissions_overview_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_overview_v_version_steps" ADD CONSTRAINT "_admissions_overview_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_schedules" ADD CONSTRAINT "admissions_counselling_schedules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_phone_numbers" ADD CONSTRAINT "admissions_counselling_phone_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_b_category_eligibility" ADD CONSTRAINT "_admissions_counselling_v_version_b_category_eligibility_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_support_enquiry_phones" ADD CONSTRAINT "admissions_support_enquiry_phones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_support_v_version_help_cards" ADD CONSTRAINT "_admissions_support_v_version_help_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_by_degree_v_version_programmes" ADD CONSTRAINT "_admissions_by_degree_v_version_programmes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_by_degree_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_syllabus_full_syllabuses" ADD CONSTRAINT "examinations_syllabus_full_syllabuses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_syllabus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_alumni_cards" ADD CONSTRAINT "placements_alumni_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_alumni"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_alumni_v_version_companies" ADD CONSTRAINT "_placements_alumni_v_version_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_alumni_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_research_profile_browse_links" ADD CONSTRAINT "site_research_profile_browse_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_research_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_policies_ragging_points" ADD CONSTRAINT "admissions_policies_ragging_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_policies_v_version_ragging_points" ADD CONSTRAINT "_admissions_policies_v_version_ragging_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_policies_documents" ADD CONSTRAINT "iqac_policies_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_disclosures_v_version_documents" ADD CONSTRAINT "_about_disclosures_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_disclosures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_academics_quick_nav_v_version_links" ADD CONSTRAINT "_academics_quick_nav_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_academics_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_academics_quick_nav_v_version_section_links" ADD CONSTRAINT "_academics_quick_nav_v_version_section_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_academics_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_quick_nav_tabs" ADD CONSTRAINT "research_quick_nav_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_committees_v_version_committees" ADD CONSTRAINT "_research_committees_v_version_committees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_committees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_scholars_v_version_b4_columns" ADD CONSTRAINT "_research_scholars_v_version_b4_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_scholars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_scholars_v_version_b4_rows" ADD CONSTRAINT "_research_scholars_v_version_b4_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_scholars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_scholars_v_version_b6_items" ADD CONSTRAINT "_research_scholars_v_version_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_scholars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_doctoral_faculty_v_version_b2_items" ADD CONSTRAINT "_research_doctoral_faculty_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_doctoral_faculty_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_doctoral_faculty_v_version_b4_items" ADD CONSTRAINT "_research_doctoral_faculty_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_doctoral_faculty_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_doctoral_faculty_v_version_b6_items" ADD CONSTRAINT "_research_doctoral_faculty_v_version_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_doctoral_faculty_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_doctoral_faculty_v_version_b8_items" ADD CONSTRAINT "_research_doctoral_faculty_v_version_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_doctoral_faculty_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_menu_items" ADD CONSTRAINT "examinations_menu_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_transport_incharges" ADD CONSTRAINT "campus_transport_incharges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_transport"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_transport_routes" ADD CONSTRAINT "campus_transport_routes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_transport"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_list_v_version_clubs" ADD CONSTRAINT "_clubs_list_v_version_clubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_list_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_memories_memories" ADD CONSTRAINT "clubs_memories_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_memories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_came_facts" ADD CONSTRAINT "clubs_came_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_came"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_came_domains" ADD CONSTRAINT "clubs_came_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_came"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_came_collection" ADD CONSTRAINT "clubs_came_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_came"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_came_memories" ADD CONSTRAINT "clubs_came_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_came"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_ewb_v_version_facts" ADD CONSTRAINT "_clubs_ewb_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_ewb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_ewb_v_version_domains" ADD CONSTRAINT "_clubs_ewb_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_ewb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_ewb_v_version_collection" ADD CONSTRAINT "_clubs_ewb_v_version_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_ewb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_ewb_v_version_memories" ADD CONSTRAINT "_clubs_ewb_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_ewb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_scope_v_version_facts" ADD CONSTRAINT "_clubs_scope_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_scope_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_scope_v_version_domains" ADD CONSTRAINT "_clubs_scope_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_scope_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_scope_v_version_collection" ADD CONSTRAINT "_clubs_scope_v_version_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_scope_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_scope_v_version_memories" ADD CONSTRAINT "_clubs_scope_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_scope_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_scope_v_version_tool_stats" ADD CONSTRAINT "_clubs_scope_v_version_tool_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_scope_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_objectives" ADD CONSTRAINT "_clubs_robotics_v_version_objectives_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_collaborations" ADD CONSTRAINT "_clubs_robotics_v_version_collaborations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_achievements" ADD CONSTRAINT "_clubs_robotics_v_version_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_pillars" ADD CONSTRAINT "_clubs_robotics_v_version_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_projects" ADD CONSTRAINT "_clubs_robotics_v_version_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_events" ADD CONSTRAINT "_clubs_robotics_v_version_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_robotics_v_version_memories" ADD CONSTRAINT "_clubs_robotics_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_robotics_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_hero_words" ADD CONSTRAINT "_student_life_sports_v_version_hero_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_stats" ADD CONSTRAINT "_student_life_sports_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_motto_lines" ADD CONSTRAINT "_student_life_sports_v_version_motto_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_legacy_paragraphs" ADD CONSTRAINT "_student_life_sports_v_version_legacy_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_sports" ADD CONSTRAINT "_student_life_sports_v_version_sports_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_more_photos" ADD CONSTRAINT "_student_life_sports_v_version_more_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_quota_stats" ADD CONSTRAINT "_student_life_sports_v_version_quota_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_quota_docs" ADD CONSTRAINT "_student_life_sports_v_version_quota_docs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_trainers" ADD CONSTRAINT "_student_life_sports_v_version_trainers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_accolades" ADD CONSTRAINT "_student_life_sports_v_version_accolades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_sports_v_version_closing_buttons" ADD CONSTRAINT "_student_life_sports_v_version_closing_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_profile_v_version_departments" ADD CONSTRAINT "_departments_profile_v_version_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_labs_labs" ADD CONSTRAINT "departments_labs_labs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_achievements_v_version_achievements" ADD CONSTRAINT "_departments_achievements_v_version_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_achievements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_achievements_v_version_roll_of_honour" ADD CONSTRAINT "_departments_achievements_v_version_roll_of_honour_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_achievements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_publications_v_version_publications" ADD CONSTRAINT "_departments_publications_v_version_publications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_publications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_subjects_subjects" ADD CONSTRAINT "departments_subjects_subjects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_curriculum_v_version_branches" ADD CONSTRAINT "_departments_curriculum_v_version_branches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_curriculum_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_documents_regulations" ADD CONSTRAINT "syllabus_documents_regulations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_documents_complete_pdfs" ADD CONSTRAINT "syllabus_documents_complete_pdfs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_documents_fallback_pdfs" ADD CONSTRAINT "syllabus_documents_fallback_pdfs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_aiml_courses" ADD CONSTRAINT "syllabus_aiml_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_aiml"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_aiml_older_courses" ADD CONSTRAINT "syllabus_aiml_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_aiml"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_eee_v_version_courses" ADD CONSTRAINT "_syllabus_eee_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_eee_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_eee_v_version_older_courses" ADD CONSTRAINT "_syllabus_eee_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_eee_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_quick_nav_tabs" ADD CONSTRAINT "about_quick_nav_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_quick_nav_jump_links" ADD CONSTRAINT "about_quick_nav_jump_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_chatbot_v_version_questions" ADD CONSTRAINT "_site_chatbot_v_version_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_chatbot_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_chatbot_v_version_quick_links" ADD CONSTRAINT "_site_chatbot_v_version_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_chatbot_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_chatbot_v_version_page_buttons" ADD CONSTRAINT "_site_chatbot_v_version_page_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_chatbot_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_search_v_version_suggestions" ADD CONSTRAINT "_site_search_v_version_suggestions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_search_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_search_v_version_quick_links" ADD CONSTRAINT "_site_search_v_version_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_search_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fee_structure_b2_columns" ADD CONSTRAINT "admissions_fee_structure_b2_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fee_structure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fee_structure_b2_rows" ADD CONSTRAINT "admissions_fee_structure_b2_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fee_structure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fee_structure_b3_items" ADD CONSTRAINT "admissions_fee_structure_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fee_structure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fee_structure_b4_items" ADD CONSTRAINT "admissions_fee_structure_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fee_structure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b4_items" ADD CONSTRAINT "_campus_sports_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b5_items" ADD CONSTRAINT "_campus_sports_v_version_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b7_items" ADD CONSTRAINT "_campus_sports_v_version_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b9_items" ADD CONSTRAINT "_campus_sports_v_version_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b11_items" ADD CONSTRAINT "_campus_sports_v_version_b11_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b13_items" ADD CONSTRAINT "_campus_sports_v_version_b13_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_sports_v_version_b15_items" ADD CONSTRAINT "_campus_sports_v_version_b15_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_sports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_cafeteria_b2_items" ADD CONSTRAINT "campus_cafeteria_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_cafeteria"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_home_placements_v_version_featured_points_order_idx" ON "payload"."_home_placements_v_version_featured_points" USING btree ("_order");
  CREATE INDEX "_home_placements_v_version_featured_points_parent_id_idx" ON "payload"."_home_placements_v_version_featured_points" USING btree ("_parent_id");
  CREATE INDEX "_iqac_best_practices_v_version_practice_cards_order_idx" ON "payload"."_iqac_best_practices_v_version_practice_cards" USING btree ("_order");
  CREATE INDEX "_iqac_best_practices_v_version_practice_cards_parent_id_idx" ON "payload"."_iqac_best_practices_v_version_practice_cards" USING btree ("_parent_id");
  CREATE INDEX "iqac_reports_links_order_idx" ON "payload"."iqac_reports_links" USING btree ("_order");
  CREATE INDEX "iqac_reports_links_parent_id_idx" ON "payload"."iqac_reports_links" USING btree ("_parent_id");
  CREATE INDEX "_iqac_nba_v_version_facts_order_idx" ON "payload"."_iqac_nba_v_version_facts" USING btree ("_order");
  CREATE INDEX "_iqac_nba_v_version_facts_parent_id_idx" ON "payload"."_iqac_nba_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "examinations_citizen_charter_service_list_order_idx" ON "payload"."examinations_citizen_charter_service_list" USING btree ("_order");
  CREATE INDEX "examinations_citizen_charter_service_list_parent_id_idx" ON "payload"."examinations_citizen_charter_service_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_coe_v_version_facts_order_idx" ON "payload"."_examinations_coe_v_version_facts" USING btree ("_order");
  CREATE INDEX "_examinations_coe_v_version_facts_parent_id_idx" ON "payload"."_examinations_coe_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "site_footer_useful_links_order_idx" ON "payload"."site_footer_useful_links" USING btree ("_order");
  CREATE INDEX "site_footer_useful_links_parent_id_idx" ON "payload"."site_footer_useful_links" USING btree ("_parent_id");
  CREATE INDEX "_about_overview_v_version_pillars_order_idx" ON "payload"."_about_overview_v_version_pillars" USING btree ("_order");
  CREATE INDEX "_about_overview_v_version_pillars_parent_id_idx" ON "payload"."_about_overview_v_version_pillars" USING btree ("_parent_id");
  CREATE INDEX "academics_overview_framework_cards_order_idx" ON "payload"."academics_overview_framework_cards" USING btree ("_order");
  CREATE INDEX "academics_overview_framework_cards_parent_id_idx" ON "payload"."academics_overview_framework_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_b_category_v_version_info_cards_order_idx" ON "payload"."_admissions_b_category_v_version_info_cards" USING btree ("_order");
  CREATE INDEX "_admissions_b_category_v_version_info_cards_parent_id_idx" ON "payload"."_admissions_b_category_v_version_info_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fees_v_version_fee_cards_order_idx" ON "payload"."_admissions_fees_v_version_fee_cards" USING btree ("_order");
  CREATE INDEX "_admissions_fees_v_version_fee_cards_parent_id_idx" ON "payload"."_admissions_fees_v_version_fee_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_campus_gallery_order_idx" ON "payload"."admissions_why_mlrit_campus_gallery" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_campus_gallery_parent_id_idx" ON "payload"."admissions_why_mlrit_campus_gallery" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_poster_facts_order_idx" ON "payload"."admissions_why_mlrit_poster_facts" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_poster_facts_parent_id_idx" ON "payload"."admissions_why_mlrit_poster_facts" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_facilities_cards_order_idx" ON "payload"."admissions_why_mlrit_facilities_cards" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_facilities_cards_parent_id_idx" ON "payload"."admissions_why_mlrit_facilities_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_campus_stats_order_idx" ON "payload"."_admissions_why_mlrit_v_version_campus_stats" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_campus_stats_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_campus_stats" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_safety_cards_order_idx" ON "payload"."_admissions_why_mlrit_v_version_safety_cards" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_safety_cards_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_safety_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_facilities_points_order_idx" ON "payload"."_admissions_why_mlrit_v_version_facilities_points" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_facilities_points_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_facilities_points" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_closing_links_order_idx" ON "payload"."_admissions_why_mlrit_v_version_closing_links" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_closing_links_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_closing_links" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_recent_stories_order_idx" ON "payload"."chronicles_overview_recent_stories" USING btree ("_order");
  CREATE INDEX "chronicles_overview_recent_stories_parent_id_idx" ON "payload"."chronicles_overview_recent_stories" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_menu_order_idx" ON "payload"."_chronicles_overview_v_version_menu" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_menu_parent_id_idx" ON "payload"."_chronicles_overview_v_version_menu" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_issue_stories_order_idx" ON "payload"."_chronicles_overview_v_version_issue_stories" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_issue_stories_parent_id_idx" ON "payload"."_chronicles_overview_v_version_issue_stories" USING btree ("_parent_id");
  CREATE INDEX "_departments_pg_v_version_specialisations_order_idx" ON "payload"."_departments_pg_v_version_specialisations" USING btree ("_order");
  CREATE INDEX "_departments_pg_v_version_specialisations_parent_id_idx" ON "payload"."_departments_pg_v_version_specialisations" USING btree ("_parent_id");
  CREATE INDEX "_examinations_downloads_v_version_policy_list_order_idx" ON "payload"."_examinations_downloads_v_version_policy_list" USING btree ("_order");
  CREATE INDEX "_examinations_downloads_v_version_policy_list_parent_id_idx" ON "payload"."_examinations_downloads_v_version_policy_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_notifications_v_version_notification_list_order_idx" ON "payload"."_examinations_notifications_v_version_notification_list" USING btree ("_order");
  CREATE INDEX "_examinations_notifications_v_version_notification_list_parent_id_idx" ON "payload"."_examinations_notifications_v_version_notification_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_regulations_regulation_list_order_idx" ON "payload"."examinations_regulations_regulation_list" USING btree ("_order");
  CREATE INDEX "examinations_regulations_regulation_list_parent_id_idx" ON "payload"."examinations_regulations_regulation_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_student_verifications_v_version_use_cases_order_idx" ON "payload"."_examinations_student_verifications_v_version_use_cases" USING btree ("_order");
  CREATE INDEX "_examinations_student_verifications_v_version_use_cases_parent_id_idx" ON "payload"."_examinations_student_verifications_v_version_use_cases" USING btree ("_parent_id");
  CREATE INDEX "iqac_composition_members_order_idx" ON "payload"."iqac_composition_members" USING btree ("_order");
  CREATE INDEX "iqac_composition_members_parent_id_idx" ON "payload"."iqac_composition_members" USING btree ("_parent_id");
  CREATE INDEX "_placements_drives_v_version_photos_order_idx" ON "payload"."_placements_drives_v_version_photos" USING btree ("_order");
  CREATE INDEX "_placements_drives_v_version_photos_parent_id_idx" ON "payload"."_placements_drives_v_version_photos" USING btree ("_parent_id");
  CREATE INDEX "placements_industry_readiness_modules_order_idx" ON "payload"."placements_industry_readiness_modules" USING btree ("_order");
  CREATE INDEX "placements_industry_readiness_modules_parent_id_idx" ON "payload"."placements_industry_readiness_modules" USING btree ("_parent_id");
  CREATE INDEX "placements_overview_explore_cards_order_idx" ON "payload"."placements_overview_explore_cards" USING btree ("_order");
  CREATE INDEX "placements_overview_explore_cards_parent_id_idx" ON "payload"."placements_overview_explore_cards" USING btree ("_parent_id");
  CREATE INDEX "student_life_overview_memory_photos_order_idx" ON "payload"."student_life_overview_memory_photos" USING btree ("_order");
  CREATE INDEX "student_life_overview_memory_photos_parent_id_idx" ON "payload"."student_life_overview_memory_photos" USING btree ("_parent_id");
  CREATE INDEX "admissions_overview_steps_order_idx" ON "payload"."admissions_overview_steps" USING btree ("_order");
  CREATE INDEX "admissions_overview_steps_parent_id_idx" ON "payload"."admissions_overview_steps" USING btree ("_parent_id");
  CREATE INDEX "_admissions_overview_v_version_steps_order_idx" ON "payload"."_admissions_overview_v_version_steps" USING btree ("_order");
  CREATE INDEX "_admissions_overview_v_version_steps_parent_id_idx" ON "payload"."_admissions_overview_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_schedules_order_idx" ON "payload"."admissions_counselling_schedules" USING btree ("_order");
  CREATE INDEX "admissions_counselling_schedules_parent_id_idx" ON "payload"."admissions_counselling_schedules" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_phone_numbers_order_idx" ON "payload"."admissions_counselling_phone_numbers" USING btree ("_order");
  CREATE INDEX "admissions_counselling_phone_numbers_parent_id_idx" ON "payload"."admissions_counselling_phone_numbers" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_b_category_eligibility_order_idx" ON "payload"."_admissions_counselling_v_version_b_category_eligibility" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_b_category_eligibility_parent_id_idx" ON "payload"."_admissions_counselling_v_version_b_category_eligibility" USING btree ("_parent_id");
  CREATE INDEX "admissions_support_enquiry_phones_order_idx" ON "payload"."admissions_support_enquiry_phones" USING btree ("_order");
  CREATE INDEX "admissions_support_enquiry_phones_parent_id_idx" ON "payload"."admissions_support_enquiry_phones" USING btree ("_parent_id");
  CREATE INDEX "_admissions_support_v_version_help_cards_order_idx" ON "payload"."_admissions_support_v_version_help_cards" USING btree ("_order");
  CREATE INDEX "_admissions_support_v_version_help_cards_parent_id_idx" ON "payload"."_admissions_support_v_version_help_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_by_degree_v_version_programmes_order_idx" ON "payload"."_admissions_by_degree_v_version_programmes" USING btree ("_order");
  CREATE INDEX "_admissions_by_degree_v_version_programmes_parent_id_idx" ON "payload"."_admissions_by_degree_v_version_programmes" USING btree ("_parent_id");
  CREATE INDEX "examinations_syllabus_full_syllabuses_order_idx" ON "payload"."examinations_syllabus_full_syllabuses" USING btree ("_order");
  CREATE INDEX "examinations_syllabus_full_syllabuses_parent_id_idx" ON "payload"."examinations_syllabus_full_syllabuses" USING btree ("_parent_id");
  CREATE INDEX "placements_alumni_cards_order_idx" ON "payload"."placements_alumni_cards" USING btree ("_order");
  CREATE INDEX "placements_alumni_cards_parent_id_idx" ON "payload"."placements_alumni_cards" USING btree ("_parent_id");
  CREATE INDEX "_placements_alumni_v_version_companies_order_idx" ON "payload"."_placements_alumni_v_version_companies" USING btree ("_order");
  CREATE INDEX "_placements_alumni_v_version_companies_parent_id_idx" ON "payload"."_placements_alumni_v_version_companies" USING btree ("_parent_id");
  CREATE INDEX "site_research_profile_browse_links_order_idx" ON "payload"."site_research_profile_browse_links" USING btree ("_order");
  CREATE INDEX "site_research_profile_browse_links_parent_id_idx" ON "payload"."site_research_profile_browse_links" USING btree ("_parent_id");
  CREATE INDEX "admissions_policies_ragging_points_order_idx" ON "payload"."admissions_policies_ragging_points" USING btree ("_order");
  CREATE INDEX "admissions_policies_ragging_points_parent_id_idx" ON "payload"."admissions_policies_ragging_points" USING btree ("_parent_id");
  CREATE INDEX "_admissions_policies_v_version_ragging_points_order_idx" ON "payload"."_admissions_policies_v_version_ragging_points" USING btree ("_order");
  CREATE INDEX "_admissions_policies_v_version_ragging_points_parent_id_idx" ON "payload"."_admissions_policies_v_version_ragging_points" USING btree ("_parent_id");
  CREATE INDEX "iqac_policies_documents_order_idx" ON "payload"."iqac_policies_documents" USING btree ("_order");
  CREATE INDEX "iqac_policies_documents_parent_id_idx" ON "payload"."iqac_policies_documents" USING btree ("_parent_id");
  CREATE INDEX "iqac_policies__status_idx" ON "payload"."iqac_policies" USING btree ("_status");
  CREATE INDEX "_about_disclosures_v_version_documents_order_idx" ON "payload"."_about_disclosures_v_version_documents" USING btree ("_order");
  CREATE INDEX "_about_disclosures_v_version_documents_parent_id_idx" ON "payload"."_about_disclosures_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_about_disclosures_v_version_version__status_idx" ON "payload"."_about_disclosures_v" USING btree ("version__status");
  CREATE INDEX "_about_disclosures_v_created_at_idx" ON "payload"."_about_disclosures_v" USING btree ("created_at");
  CREATE INDEX "_about_disclosures_v_updated_at_idx" ON "payload"."_about_disclosures_v" USING btree ("updated_at");
  CREATE INDEX "_about_disclosures_v_latest_idx" ON "payload"."_about_disclosures_v" USING btree ("latest");
  CREATE INDEX "_academics_quick_nav_v_version_links_order_idx" ON "payload"."_academics_quick_nav_v_version_links" USING btree ("_order");
  CREATE INDEX "_academics_quick_nav_v_version_links_parent_id_idx" ON "payload"."_academics_quick_nav_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_academics_quick_nav_v_version_section_links_order_idx" ON "payload"."_academics_quick_nav_v_version_section_links" USING btree ("_order");
  CREATE INDEX "_academics_quick_nav_v_version_section_links_parent_id_idx" ON "payload"."_academics_quick_nav_v_version_section_links" USING btree ("_parent_id");
  CREATE INDEX "_academics_quick_nav_v_version_version__status_idx" ON "payload"."_academics_quick_nav_v" USING btree ("version__status");
  CREATE INDEX "_academics_quick_nav_v_created_at_idx" ON "payload"."_academics_quick_nav_v" USING btree ("created_at");
  CREATE INDEX "_academics_quick_nav_v_updated_at_idx" ON "payload"."_academics_quick_nav_v" USING btree ("updated_at");
  CREATE INDEX "_academics_quick_nav_v_latest_idx" ON "payload"."_academics_quick_nav_v" USING btree ("latest");
  CREATE INDEX "research_quick_nav_tabs_order_idx" ON "payload"."research_quick_nav_tabs" USING btree ("_order");
  CREATE INDEX "research_quick_nav_tabs_parent_id_idx" ON "payload"."research_quick_nav_tabs" USING btree ("_parent_id");
  CREATE INDEX "research_quick_nav__status_idx" ON "payload"."research_quick_nav" USING btree ("_status");
  CREATE INDEX "_research_committees_v_version_committees_order_idx" ON "payload"."_research_committees_v_version_committees" USING btree ("_order");
  CREATE INDEX "_research_committees_v_version_committees_parent_id_idx" ON "payload"."_research_committees_v_version_committees" USING btree ("_parent_id");
  CREATE INDEX "_research_committees_v_version_version__status_idx" ON "payload"."_research_committees_v" USING btree ("version__status");
  CREATE INDEX "_research_committees_v_created_at_idx" ON "payload"."_research_committees_v" USING btree ("created_at");
  CREATE INDEX "_research_committees_v_updated_at_idx" ON "payload"."_research_committees_v" USING btree ("updated_at");
  CREATE INDEX "_research_committees_v_latest_idx" ON "payload"."_research_committees_v" USING btree ("latest");
  CREATE INDEX "_research_scholars_v_version_b4_columns_order_idx" ON "payload"."_research_scholars_v_version_b4_columns" USING btree ("_order");
  CREATE INDEX "_research_scholars_v_version_b4_columns_parent_id_idx" ON "payload"."_research_scholars_v_version_b4_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_scholars_v_version_b4_rows_order_idx" ON "payload"."_research_scholars_v_version_b4_rows" USING btree ("_order");
  CREATE INDEX "_research_scholars_v_version_b4_rows_parent_id_idx" ON "payload"."_research_scholars_v_version_b4_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_scholars_v_version_b6_items_order_idx" ON "payload"."_research_scholars_v_version_b6_items" USING btree ("_order");
  CREATE INDEX "_research_scholars_v_version_b6_items_parent_id_idx" ON "payload"."_research_scholars_v_version_b6_items" USING btree ("_parent_id");
  CREATE INDEX "_research_scholars_v_version_version__status_idx" ON "payload"."_research_scholars_v" USING btree ("version__status");
  CREATE INDEX "_research_scholars_v_created_at_idx" ON "payload"."_research_scholars_v" USING btree ("created_at");
  CREATE INDEX "_research_scholars_v_updated_at_idx" ON "payload"."_research_scholars_v" USING btree ("updated_at");
  CREATE INDEX "_research_scholars_v_latest_idx" ON "payload"."_research_scholars_v" USING btree ("latest");
  CREATE INDEX "_research_doctoral_faculty_v_version_b2_items_order_idx" ON "payload"."_research_doctoral_faculty_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_research_doctoral_faculty_v_version_b2_items_parent_id_idx" ON "payload"."_research_doctoral_faculty_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_research_doctoral_faculty_v_version_b4_items_order_idx" ON "payload"."_research_doctoral_faculty_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_research_doctoral_faculty_v_version_b4_items_parent_id_idx" ON "payload"."_research_doctoral_faculty_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_research_doctoral_faculty_v_version_b6_items_order_idx" ON "payload"."_research_doctoral_faculty_v_version_b6_items" USING btree ("_order");
  CREATE INDEX "_research_doctoral_faculty_v_version_b6_items_parent_id_idx" ON "payload"."_research_doctoral_faculty_v_version_b6_items" USING btree ("_parent_id");
  CREATE INDEX "_research_doctoral_faculty_v_version_b8_items_order_idx" ON "payload"."_research_doctoral_faculty_v_version_b8_items" USING btree ("_order");
  CREATE INDEX "_research_doctoral_faculty_v_version_b8_items_parent_id_idx" ON "payload"."_research_doctoral_faculty_v_version_b8_items" USING btree ("_parent_id");
  CREATE INDEX "_research_doctoral_faculty_v_version_version__status_idx" ON "payload"."_research_doctoral_faculty_v" USING btree ("version__status");
  CREATE INDEX "_research_doctoral_faculty_v_created_at_idx" ON "payload"."_research_doctoral_faculty_v" USING btree ("created_at");
  CREATE INDEX "_research_doctoral_faculty_v_updated_at_idx" ON "payload"."_research_doctoral_faculty_v" USING btree ("updated_at");
  CREATE INDEX "_research_doctoral_faculty_v_latest_idx" ON "payload"."_research_doctoral_faculty_v" USING btree ("latest");
  CREATE INDEX "examinations_menu_items_order_idx" ON "payload"."examinations_menu_items" USING btree ("_order");
  CREATE INDEX "examinations_menu_items_parent_id_idx" ON "payload"."examinations_menu_items" USING btree ("_parent_id");
  CREATE INDEX "examinations_menu__status_idx" ON "payload"."examinations_menu" USING btree ("_status");
  CREATE INDEX "campus_transport_incharges_order_idx" ON "payload"."campus_transport_incharges" USING btree ("_order");
  CREATE INDEX "campus_transport_incharges_parent_id_idx" ON "payload"."campus_transport_incharges" USING btree ("_parent_id");
  CREATE INDEX "campus_transport_routes_order_idx" ON "payload"."campus_transport_routes" USING btree ("_order");
  CREATE INDEX "campus_transport_routes_parent_id_idx" ON "payload"."campus_transport_routes" USING btree ("_parent_id");
  CREATE INDEX "campus_transport__status_idx" ON "payload"."campus_transport" USING btree ("_status");
  CREATE INDEX "_clubs_list_v_version_clubs_order_idx" ON "payload"."_clubs_list_v_version_clubs" USING btree ("_order");
  CREATE INDEX "_clubs_list_v_version_clubs_parent_id_idx" ON "payload"."_clubs_list_v_version_clubs" USING btree ("_parent_id");
  CREATE INDEX "_clubs_list_v_version_version__status_idx" ON "payload"."_clubs_list_v" USING btree ("version__status");
  CREATE INDEX "_clubs_list_v_created_at_idx" ON "payload"."_clubs_list_v" USING btree ("created_at");
  CREATE INDEX "_clubs_list_v_updated_at_idx" ON "payload"."_clubs_list_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_list_v_latest_idx" ON "payload"."_clubs_list_v" USING btree ("latest");
  CREATE INDEX "clubs_memories_memories_order_idx" ON "payload"."clubs_memories_memories" USING btree ("_order");
  CREATE INDEX "clubs_memories_memories_parent_id_idx" ON "payload"."clubs_memories_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_memories__status_idx" ON "payload"."clubs_memories" USING btree ("_status");
  CREATE INDEX "clubs_came_facts_order_idx" ON "payload"."clubs_came_facts" USING btree ("_order");
  CREATE INDEX "clubs_came_facts_parent_id_idx" ON "payload"."clubs_came_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_came_domains_order_idx" ON "payload"."clubs_came_domains" USING btree ("_order");
  CREATE INDEX "clubs_came_domains_parent_id_idx" ON "payload"."clubs_came_domains" USING btree ("_parent_id");
  CREATE INDEX "clubs_came_collection_order_idx" ON "payload"."clubs_came_collection" USING btree ("_order");
  CREATE INDEX "clubs_came_collection_parent_id_idx" ON "payload"."clubs_came_collection" USING btree ("_parent_id");
  CREATE INDEX "clubs_came_memories_order_idx" ON "payload"."clubs_came_memories" USING btree ("_order");
  CREATE INDEX "clubs_came_memories_parent_id_idx" ON "payload"."clubs_came_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_came__status_idx" ON "payload"."clubs_came" USING btree ("_status");
  CREATE INDEX "_clubs_ewb_v_version_facts_order_idx" ON "payload"."_clubs_ewb_v_version_facts" USING btree ("_order");
  CREATE INDEX "_clubs_ewb_v_version_facts_parent_id_idx" ON "payload"."_clubs_ewb_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_ewb_v_version_domains_order_idx" ON "payload"."_clubs_ewb_v_version_domains" USING btree ("_order");
  CREATE INDEX "_clubs_ewb_v_version_domains_parent_id_idx" ON "payload"."_clubs_ewb_v_version_domains" USING btree ("_parent_id");
  CREATE INDEX "_clubs_ewb_v_version_collection_order_idx" ON "payload"."_clubs_ewb_v_version_collection" USING btree ("_order");
  CREATE INDEX "_clubs_ewb_v_version_collection_parent_id_idx" ON "payload"."_clubs_ewb_v_version_collection" USING btree ("_parent_id");
  CREATE INDEX "_clubs_ewb_v_version_memories_order_idx" ON "payload"."_clubs_ewb_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_ewb_v_version_memories_parent_id_idx" ON "payload"."_clubs_ewb_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_ewb_v_version_version__status_idx" ON "payload"."_clubs_ewb_v" USING btree ("version__status");
  CREATE INDEX "_clubs_ewb_v_created_at_idx" ON "payload"."_clubs_ewb_v" USING btree ("created_at");
  CREATE INDEX "_clubs_ewb_v_updated_at_idx" ON "payload"."_clubs_ewb_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_ewb_v_latest_idx" ON "payload"."_clubs_ewb_v" USING btree ("latest");
  CREATE INDEX "_clubs_scope_v_version_facts_order_idx" ON "payload"."_clubs_scope_v_version_facts" USING btree ("_order");
  CREATE INDEX "_clubs_scope_v_version_facts_parent_id_idx" ON "payload"."_clubs_scope_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_scope_v_version_domains_order_idx" ON "payload"."_clubs_scope_v_version_domains" USING btree ("_order");
  CREATE INDEX "_clubs_scope_v_version_domains_parent_id_idx" ON "payload"."_clubs_scope_v_version_domains" USING btree ("_parent_id");
  CREATE INDEX "_clubs_scope_v_version_collection_order_idx" ON "payload"."_clubs_scope_v_version_collection" USING btree ("_order");
  CREATE INDEX "_clubs_scope_v_version_collection_parent_id_idx" ON "payload"."_clubs_scope_v_version_collection" USING btree ("_parent_id");
  CREATE INDEX "_clubs_scope_v_version_memories_order_idx" ON "payload"."_clubs_scope_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_scope_v_version_memories_parent_id_idx" ON "payload"."_clubs_scope_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_scope_v_version_tool_stats_order_idx" ON "payload"."_clubs_scope_v_version_tool_stats" USING btree ("_order");
  CREATE INDEX "_clubs_scope_v_version_tool_stats_parent_id_idx" ON "payload"."_clubs_scope_v_version_tool_stats" USING btree ("_parent_id");
  CREATE INDEX "_clubs_scope_v_version_version__status_idx" ON "payload"."_clubs_scope_v" USING btree ("version__status");
  CREATE INDEX "_clubs_scope_v_created_at_idx" ON "payload"."_clubs_scope_v" USING btree ("created_at");
  CREATE INDEX "_clubs_scope_v_updated_at_idx" ON "payload"."_clubs_scope_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_scope_v_latest_idx" ON "payload"."_clubs_scope_v" USING btree ("latest");
  CREATE INDEX "_clubs_robotics_v_version_objectives_order_idx" ON "payload"."_clubs_robotics_v_version_objectives" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_objectives_parent_id_idx" ON "payload"."_clubs_robotics_v_version_objectives" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_collaborations_order_idx" ON "payload"."_clubs_robotics_v_version_collaborations" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_collaborations_parent_id_idx" ON "payload"."_clubs_robotics_v_version_collaborations" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_achievements_order_idx" ON "payload"."_clubs_robotics_v_version_achievements" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_achievements_parent_id_idx" ON "payload"."_clubs_robotics_v_version_achievements" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_pillars_order_idx" ON "payload"."_clubs_robotics_v_version_pillars" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_pillars_parent_id_idx" ON "payload"."_clubs_robotics_v_version_pillars" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_projects_order_idx" ON "payload"."_clubs_robotics_v_version_projects" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_projects_parent_id_idx" ON "payload"."_clubs_robotics_v_version_projects" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_events_order_idx" ON "payload"."_clubs_robotics_v_version_events" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_events_parent_id_idx" ON "payload"."_clubs_robotics_v_version_events" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_memories_order_idx" ON "payload"."_clubs_robotics_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_robotics_v_version_memories_parent_id_idx" ON "payload"."_clubs_robotics_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_robotics_v_version_version__status_idx" ON "payload"."_clubs_robotics_v" USING btree ("version__status");
  CREATE INDEX "_clubs_robotics_v_created_at_idx" ON "payload"."_clubs_robotics_v" USING btree ("created_at");
  CREATE INDEX "_clubs_robotics_v_updated_at_idx" ON "payload"."_clubs_robotics_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_robotics_v_latest_idx" ON "payload"."_clubs_robotics_v" USING btree ("latest");
  CREATE INDEX "_student_life_sports_v_version_hero_words_order_idx" ON "payload"."_student_life_sports_v_version_hero_words" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_hero_words_parent_id_idx" ON "payload"."_student_life_sports_v_version_hero_words" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_stats_order_idx" ON "payload"."_student_life_sports_v_version_stats" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_stats_parent_id_idx" ON "payload"."_student_life_sports_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_motto_lines_order_idx" ON "payload"."_student_life_sports_v_version_motto_lines" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_motto_lines_parent_id_idx" ON "payload"."_student_life_sports_v_version_motto_lines" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_legacy_paragraphs_order_idx" ON "payload"."_student_life_sports_v_version_legacy_paragraphs" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_legacy_paragraphs_parent_id_idx" ON "payload"."_student_life_sports_v_version_legacy_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_sports_order_idx" ON "payload"."_student_life_sports_v_version_sports" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_sports_parent_id_idx" ON "payload"."_student_life_sports_v_version_sports" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_more_photos_order_idx" ON "payload"."_student_life_sports_v_version_more_photos" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_more_photos_parent_id_idx" ON "payload"."_student_life_sports_v_version_more_photos" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_quota_stats_order_idx" ON "payload"."_student_life_sports_v_version_quota_stats" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_quota_stats_parent_id_idx" ON "payload"."_student_life_sports_v_version_quota_stats" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_quota_docs_order_idx" ON "payload"."_student_life_sports_v_version_quota_docs" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_quota_docs_parent_id_idx" ON "payload"."_student_life_sports_v_version_quota_docs" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_trainers_order_idx" ON "payload"."_student_life_sports_v_version_trainers" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_trainers_parent_id_idx" ON "payload"."_student_life_sports_v_version_trainers" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_accolades_order_idx" ON "payload"."_student_life_sports_v_version_accolades" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_accolades_parent_id_idx" ON "payload"."_student_life_sports_v_version_accolades" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_closing_buttons_order_idx" ON "payload"."_student_life_sports_v_version_closing_buttons" USING btree ("_order");
  CREATE INDEX "_student_life_sports_v_version_closing_buttons_parent_id_idx" ON "payload"."_student_life_sports_v_version_closing_buttons" USING btree ("_parent_id");
  CREATE INDEX "_student_life_sports_v_version_version__status_idx" ON "payload"."_student_life_sports_v" USING btree ("version__status");
  CREATE INDEX "_student_life_sports_v_created_at_idx" ON "payload"."_student_life_sports_v" USING btree ("created_at");
  CREATE INDEX "_student_life_sports_v_updated_at_idx" ON "payload"."_student_life_sports_v" USING btree ("updated_at");
  CREATE INDEX "_student_life_sports_v_latest_idx" ON "payload"."_student_life_sports_v" USING btree ("latest");
  CREATE INDEX "_departments_profile_v_version_departments_order_idx" ON "payload"."_departments_profile_v_version_departments" USING btree ("_order");
  CREATE INDEX "_departments_profile_v_version_departments_parent_id_idx" ON "payload"."_departments_profile_v_version_departments" USING btree ("_parent_id");
  CREATE INDEX "_departments_profile_v_version_version__status_idx" ON "payload"."_departments_profile_v" USING btree ("version__status");
  CREATE INDEX "_departments_profile_v_created_at_idx" ON "payload"."_departments_profile_v" USING btree ("created_at");
  CREATE INDEX "_departments_profile_v_updated_at_idx" ON "payload"."_departments_profile_v" USING btree ("updated_at");
  CREATE INDEX "_departments_profile_v_latest_idx" ON "payload"."_departments_profile_v" USING btree ("latest");
  CREATE INDEX "departments_labs_labs_order_idx" ON "payload"."departments_labs_labs" USING btree ("_order");
  CREATE INDEX "departments_labs_labs_parent_id_idx" ON "payload"."departments_labs_labs" USING btree ("_parent_id");
  CREATE INDEX "departments_labs__status_idx" ON "payload"."departments_labs" USING btree ("_status");
  CREATE INDEX "_departments_achievements_v_version_achievements_order_idx" ON "payload"."_departments_achievements_v_version_achievements" USING btree ("_order");
  CREATE INDEX "_departments_achievements_v_version_achievements_parent_id_idx" ON "payload"."_departments_achievements_v_version_achievements" USING btree ("_parent_id");
  CREATE INDEX "_departments_achievements_v_version_roll_of_honour_order_idx" ON "payload"."_departments_achievements_v_version_roll_of_honour" USING btree ("_order");
  CREATE INDEX "_departments_achievements_v_version_roll_of_honour_parent_id_idx" ON "payload"."_departments_achievements_v_version_roll_of_honour" USING btree ("_parent_id");
  CREATE INDEX "_departments_achievements_v_version_version__status_idx" ON "payload"."_departments_achievements_v" USING btree ("version__status");
  CREATE INDEX "_departments_achievements_v_created_at_idx" ON "payload"."_departments_achievements_v" USING btree ("created_at");
  CREATE INDEX "_departments_achievements_v_updated_at_idx" ON "payload"."_departments_achievements_v" USING btree ("updated_at");
  CREATE INDEX "_departments_achievements_v_latest_idx" ON "payload"."_departments_achievements_v" USING btree ("latest");
  CREATE INDEX "_departments_publications_v_version_publications_order_idx" ON "payload"."_departments_publications_v_version_publications" USING btree ("_order");
  CREATE INDEX "_departments_publications_v_version_publications_parent_id_idx" ON "payload"."_departments_publications_v_version_publications" USING btree ("_parent_id");
  CREATE INDEX "_departments_publications_v_version_version__status_idx" ON "payload"."_departments_publications_v" USING btree ("version__status");
  CREATE INDEX "_departments_publications_v_created_at_idx" ON "payload"."_departments_publications_v" USING btree ("created_at");
  CREATE INDEX "_departments_publications_v_updated_at_idx" ON "payload"."_departments_publications_v" USING btree ("updated_at");
  CREATE INDEX "_departments_publications_v_latest_idx" ON "payload"."_departments_publications_v" USING btree ("latest");
  CREATE INDEX "departments_subjects_subjects_order_idx" ON "payload"."departments_subjects_subjects" USING btree ("_order");
  CREATE INDEX "departments_subjects_subjects_parent_id_idx" ON "payload"."departments_subjects_subjects" USING btree ("_parent_id");
  CREATE INDEX "departments_subjects__status_idx" ON "payload"."departments_subjects" USING btree ("_status");
  CREATE INDEX "_departments_curriculum_v_version_branches_order_idx" ON "payload"."_departments_curriculum_v_version_branches" USING btree ("_order");
  CREATE INDEX "_departments_curriculum_v_version_branches_parent_id_idx" ON "payload"."_departments_curriculum_v_version_branches" USING btree ("_parent_id");
  CREATE INDEX "_departments_curriculum_v_version_version__status_idx" ON "payload"."_departments_curriculum_v" USING btree ("version__status");
  CREATE INDEX "_departments_curriculum_v_created_at_idx" ON "payload"."_departments_curriculum_v" USING btree ("created_at");
  CREATE INDEX "_departments_curriculum_v_updated_at_idx" ON "payload"."_departments_curriculum_v" USING btree ("updated_at");
  CREATE INDEX "_departments_curriculum_v_latest_idx" ON "payload"."_departments_curriculum_v" USING btree ("latest");
  CREATE INDEX "syllabus_documents_regulations_order_idx" ON "payload"."syllabus_documents_regulations" USING btree ("_order");
  CREATE INDEX "syllabus_documents_regulations_parent_id_idx" ON "payload"."syllabus_documents_regulations" USING btree ("_parent_id");
  CREATE INDEX "syllabus_documents_complete_pdfs_order_idx" ON "payload"."syllabus_documents_complete_pdfs" USING btree ("_order");
  CREATE INDEX "syllabus_documents_complete_pdfs_parent_id_idx" ON "payload"."syllabus_documents_complete_pdfs" USING btree ("_parent_id");
  CREATE INDEX "syllabus_documents_fallback_pdfs_order_idx" ON "payload"."syllabus_documents_fallback_pdfs" USING btree ("_order");
  CREATE INDEX "syllabus_documents_fallback_pdfs_parent_id_idx" ON "payload"."syllabus_documents_fallback_pdfs" USING btree ("_parent_id");
  CREATE INDEX "syllabus_documents__status_idx" ON "payload"."syllabus_documents" USING btree ("_status");
  CREATE INDEX "syllabus_aiml_courses_order_idx" ON "payload"."syllabus_aiml_courses" USING btree ("_order");
  CREATE INDEX "syllabus_aiml_courses_parent_id_idx" ON "payload"."syllabus_aiml_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_aiml_older_courses_order_idx" ON "payload"."syllabus_aiml_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_aiml_older_courses_parent_id_idx" ON "payload"."syllabus_aiml_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_aiml__status_idx" ON "payload"."syllabus_aiml" USING btree ("_status");
  CREATE INDEX "_syllabus_eee_v_version_courses_order_idx" ON "payload"."_syllabus_eee_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_eee_v_version_courses_parent_id_idx" ON "payload"."_syllabus_eee_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_eee_v_version_older_courses_order_idx" ON "payload"."_syllabus_eee_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_eee_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_eee_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_eee_v_version_version__status_idx" ON "payload"."_syllabus_eee_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_eee_v_created_at_idx" ON "payload"."_syllabus_eee_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_eee_v_updated_at_idx" ON "payload"."_syllabus_eee_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_eee_v_latest_idx" ON "payload"."_syllabus_eee_v" USING btree ("latest");
  CREATE INDEX "about_quick_nav_tabs_order_idx" ON "payload"."about_quick_nav_tabs" USING btree ("_order");
  CREATE INDEX "about_quick_nav_tabs_parent_id_idx" ON "payload"."about_quick_nav_tabs" USING btree ("_parent_id");
  CREATE INDEX "about_quick_nav_jump_links_order_idx" ON "payload"."about_quick_nav_jump_links" USING btree ("_order");
  CREATE INDEX "about_quick_nav_jump_links_parent_id_idx" ON "payload"."about_quick_nav_jump_links" USING btree ("_parent_id");
  CREATE INDEX "about_quick_nav__status_idx" ON "payload"."about_quick_nav" USING btree ("_status");
  CREATE INDEX "_site_chatbot_v_version_questions_order_idx" ON "payload"."_site_chatbot_v_version_questions" USING btree ("_order");
  CREATE INDEX "_site_chatbot_v_version_questions_parent_id_idx" ON "payload"."_site_chatbot_v_version_questions" USING btree ("_parent_id");
  CREATE INDEX "_site_chatbot_v_version_quick_links_order_idx" ON "payload"."_site_chatbot_v_version_quick_links" USING btree ("_order");
  CREATE INDEX "_site_chatbot_v_version_quick_links_parent_id_idx" ON "payload"."_site_chatbot_v_version_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_site_chatbot_v_version_page_buttons_order_idx" ON "payload"."_site_chatbot_v_version_page_buttons" USING btree ("_order");
  CREATE INDEX "_site_chatbot_v_version_page_buttons_parent_id_idx" ON "payload"."_site_chatbot_v_version_page_buttons" USING btree ("_parent_id");
  CREATE INDEX "_site_chatbot_v_version_version__status_idx" ON "payload"."_site_chatbot_v" USING btree ("version__status");
  CREATE INDEX "_site_chatbot_v_created_at_idx" ON "payload"."_site_chatbot_v" USING btree ("created_at");
  CREATE INDEX "_site_chatbot_v_updated_at_idx" ON "payload"."_site_chatbot_v" USING btree ("updated_at");
  CREATE INDEX "_site_chatbot_v_latest_idx" ON "payload"."_site_chatbot_v" USING btree ("latest");
  CREATE INDEX "_site_search_v_version_suggestions_order_idx" ON "payload"."_site_search_v_version_suggestions" USING btree ("_order");
  CREATE INDEX "_site_search_v_version_suggestions_parent_id_idx" ON "payload"."_site_search_v_version_suggestions" USING btree ("_parent_id");
  CREATE INDEX "_site_search_v_version_quick_links_order_idx" ON "payload"."_site_search_v_version_quick_links" USING btree ("_order");
  CREATE INDEX "_site_search_v_version_quick_links_parent_id_idx" ON "payload"."_site_search_v_version_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_site_search_v_version_version__status_idx" ON "payload"."_site_search_v" USING btree ("version__status");
  CREATE INDEX "_site_search_v_created_at_idx" ON "payload"."_site_search_v" USING btree ("created_at");
  CREATE INDEX "_site_search_v_updated_at_idx" ON "payload"."_site_search_v" USING btree ("updated_at");
  CREATE INDEX "_site_search_v_latest_idx" ON "payload"."_site_search_v" USING btree ("latest");
  CREATE INDEX "_site_not_found_v_version_version__status_idx" ON "payload"."_site_not_found_v" USING btree ("version__status");
  CREATE INDEX "_site_not_found_v_created_at_idx" ON "payload"."_site_not_found_v" USING btree ("created_at");
  CREATE INDEX "_site_not_found_v_updated_at_idx" ON "payload"."_site_not_found_v" USING btree ("updated_at");
  CREATE INDEX "_site_not_found_v_latest_idx" ON "payload"."_site_not_found_v" USING btree ("latest");
  CREATE INDEX "admissions_fee_structure_b2_columns_order_idx" ON "payload"."admissions_fee_structure_b2_columns" USING btree ("_order");
  CREATE INDEX "admissions_fee_structure_b2_columns_parent_id_idx" ON "payload"."admissions_fee_structure_b2_columns" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_structure_b2_rows_order_idx" ON "payload"."admissions_fee_structure_b2_rows" USING btree ("_order");
  CREATE INDEX "admissions_fee_structure_b2_rows_parent_id_idx" ON "payload"."admissions_fee_structure_b2_rows" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_structure_b3_items_order_idx" ON "payload"."admissions_fee_structure_b3_items" USING btree ("_order");
  CREATE INDEX "admissions_fee_structure_b3_items_parent_id_idx" ON "payload"."admissions_fee_structure_b3_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_structure_b4_items_order_idx" ON "payload"."admissions_fee_structure_b4_items" USING btree ("_order");
  CREATE INDEX "admissions_fee_structure_b4_items_parent_id_idx" ON "payload"."admissions_fee_structure_b4_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_structure__status_idx" ON "payload"."admissions_fee_structure" USING btree ("_status");
  CREATE INDEX "_campus_sports_v_version_b4_items_order_idx" ON "payload"."_campus_sports_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b4_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b5_items_order_idx" ON "payload"."_campus_sports_v_version_b5_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b5_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b5_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b7_items_order_idx" ON "payload"."_campus_sports_v_version_b7_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b7_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b7_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b9_items_order_idx" ON "payload"."_campus_sports_v_version_b9_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b9_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b9_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b11_items_order_idx" ON "payload"."_campus_sports_v_version_b11_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b11_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b11_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b13_items_order_idx" ON "payload"."_campus_sports_v_version_b13_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b13_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b13_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_b15_items_order_idx" ON "payload"."_campus_sports_v_version_b15_items" USING btree ("_order");
  CREATE INDEX "_campus_sports_v_version_b15_items_parent_id_idx" ON "payload"."_campus_sports_v_version_b15_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_sports_v_version_version__status_idx" ON "payload"."_campus_sports_v" USING btree ("version__status");
  CREATE INDEX "_campus_sports_v_created_at_idx" ON "payload"."_campus_sports_v" USING btree ("created_at");
  CREATE INDEX "_campus_sports_v_updated_at_idx" ON "payload"."_campus_sports_v" USING btree ("updated_at");
  CREATE INDEX "_campus_sports_v_latest_idx" ON "payload"."_campus_sports_v" USING btree ("latest");
  CREATE INDEX "campus_cafeteria_b2_items_order_idx" ON "payload"."campus_cafeteria_b2_items" USING btree ("_order");
  CREATE INDEX "campus_cafeteria_b2_items_parent_id_idx" ON "payload"."campus_cafeteria_b2_items" USING btree ("_parent_id");
  CREATE INDEX "campus_cafeteria__status_idx" ON "payload"."campus_cafeteria" USING btree ("_status");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."_home_placements_v_version_featured_points" CASCADE;
  DROP TABLE "payload"."_iqac_best_practices_v_version_practice_cards" CASCADE;
  DROP TABLE "payload"."iqac_reports_links" CASCADE;
  DROP TABLE "payload"."_iqac_nba_v_version_facts" CASCADE;
  DROP TABLE "payload"."examinations_citizen_charter_service_list" CASCADE;
  DROP TABLE "payload"."_examinations_coe_v_version_facts" CASCADE;
  DROP TABLE "payload"."site_footer_useful_links" CASCADE;
  DROP TABLE "payload"."_about_overview_v_version_pillars" CASCADE;
  DROP TABLE "payload"."academics_overview_framework_cards" CASCADE;
  DROP TABLE "payload"."_admissions_b_category_v_version_info_cards" CASCADE;
  DROP TABLE "payload"."_admissions_fees_v_version_fee_cards" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_campus_gallery" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_poster_facts" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_facilities_cards" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_campus_stats" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_safety_cards" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_facilities_points" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_closing_links" CASCADE;
  DROP TABLE "payload"."chronicles_overview_recent_stories" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_menu" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_issue_stories" CASCADE;
  DROP TABLE "payload"."_departments_pg_v_version_specialisations" CASCADE;
  DROP TABLE "payload"."_examinations_downloads_v_version_policy_list" CASCADE;
  DROP TABLE "payload"."_examinations_notifications_v_version_notification_list" CASCADE;
  DROP TABLE "payload"."examinations_regulations_regulation_list" CASCADE;
  DROP TABLE "payload"."_examinations_student_verifications_v_version_use_cases" CASCADE;
  DROP TABLE "payload"."iqac_composition_members" CASCADE;
  DROP TABLE "payload"."_placements_drives_v_version_photos" CASCADE;
  DROP TABLE "payload"."placements_industry_readiness_modules" CASCADE;
  DROP TABLE "payload"."placements_overview_explore_cards" CASCADE;
  DROP TABLE "payload"."student_life_overview_memory_photos" CASCADE;
  DROP TABLE "payload"."admissions_overview_steps" CASCADE;
  DROP TABLE "payload"."_admissions_overview_v_version_steps" CASCADE;
  DROP TABLE "payload"."admissions_counselling_schedules" CASCADE;
  DROP TABLE "payload"."admissions_counselling_phone_numbers" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_b_category_eligibility" CASCADE;
  DROP TABLE "payload"."admissions_support_enquiry_phones" CASCADE;
  DROP TABLE "payload"."_admissions_support_v_version_help_cards" CASCADE;
  DROP TABLE "payload"."_admissions_by_degree_v_version_programmes" CASCADE;
  DROP TABLE "payload"."examinations_syllabus_full_syllabuses" CASCADE;
  DROP TABLE "payload"."placements_alumni_cards" CASCADE;
  DROP TABLE "payload"."_placements_alumni_v_version_companies" CASCADE;
  DROP TABLE "payload"."site_research_profile_browse_links" CASCADE;
  DROP TABLE "payload"."admissions_policies_ragging_points" CASCADE;
  DROP TABLE "payload"."_admissions_policies_v_version_ragging_points" CASCADE;
  DROP TABLE "payload"."iqac_policies_documents" CASCADE;
  DROP TABLE "payload"."iqac_policies" CASCADE;
  DROP TABLE "payload"."_about_disclosures_v_version_documents" CASCADE;
  DROP TABLE "payload"."_about_disclosures_v" CASCADE;
  DROP TABLE "payload"."_academics_quick_nav_v_version_links" CASCADE;
  DROP TABLE "payload"."_academics_quick_nav_v_version_section_links" CASCADE;
  DROP TABLE "payload"."_academics_quick_nav_v" CASCADE;
  DROP TABLE "payload"."research_quick_nav_tabs" CASCADE;
  DROP TABLE "payload"."research_quick_nav" CASCADE;
  DROP TABLE "payload"."_research_committees_v_version_committees" CASCADE;
  DROP TABLE "payload"."_research_committees_v" CASCADE;
  DROP TABLE "payload"."_research_scholars_v_version_b4_columns" CASCADE;
  DROP TABLE "payload"."_research_scholars_v_version_b4_rows" CASCADE;
  DROP TABLE "payload"."_research_scholars_v_version_b6_items" CASCADE;
  DROP TABLE "payload"."_research_scholars_v" CASCADE;
  DROP TABLE "payload"."_research_doctoral_faculty_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_research_doctoral_faculty_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_research_doctoral_faculty_v_version_b6_items" CASCADE;
  DROP TABLE "payload"."_research_doctoral_faculty_v_version_b8_items" CASCADE;
  DROP TABLE "payload"."_research_doctoral_faculty_v" CASCADE;
  DROP TABLE "payload"."examinations_menu_items" CASCADE;
  DROP TABLE "payload"."examinations_menu" CASCADE;
  DROP TABLE "payload"."campus_transport_incharges" CASCADE;
  DROP TABLE "payload"."campus_transport_routes" CASCADE;
  DROP TABLE "payload"."campus_transport" CASCADE;
  DROP TABLE "payload"."_clubs_list_v_version_clubs" CASCADE;
  DROP TABLE "payload"."_clubs_list_v" CASCADE;
  DROP TABLE "payload"."clubs_memories_memories" CASCADE;
  DROP TABLE "payload"."clubs_memories" CASCADE;
  DROP TABLE "payload"."clubs_came_facts" CASCADE;
  DROP TABLE "payload"."clubs_came_domains" CASCADE;
  DROP TABLE "payload"."clubs_came_collection" CASCADE;
  DROP TABLE "payload"."clubs_came_memories" CASCADE;
  DROP TABLE "payload"."clubs_came" CASCADE;
  DROP TABLE "payload"."_clubs_ewb_v_version_facts" CASCADE;
  DROP TABLE "payload"."_clubs_ewb_v_version_domains" CASCADE;
  DROP TABLE "payload"."_clubs_ewb_v_version_collection" CASCADE;
  DROP TABLE "payload"."_clubs_ewb_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_ewb_v" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v_version_facts" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v_version_domains" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v_version_collection" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v_version_tool_stats" CASCADE;
  DROP TABLE "payload"."_clubs_scope_v" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_objectives" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_collaborations" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_achievements" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_pillars" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_projects" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_events" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_robotics_v" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_hero_words" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_stats" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_motto_lines" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_legacy_paragraphs" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_sports" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_more_photos" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_quota_stats" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_quota_docs" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_trainers" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_accolades" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v_version_closing_buttons" CASCADE;
  DROP TABLE "payload"."_student_life_sports_v" CASCADE;
  DROP TABLE "payload"."_departments_profile_v_version_departments" CASCADE;
  DROP TABLE "payload"."_departments_profile_v" CASCADE;
  DROP TABLE "payload"."departments_labs_labs" CASCADE;
  DROP TABLE "payload"."departments_labs" CASCADE;
  DROP TABLE "payload"."_departments_achievements_v_version_achievements" CASCADE;
  DROP TABLE "payload"."_departments_achievements_v_version_roll_of_honour" CASCADE;
  DROP TABLE "payload"."_departments_achievements_v" CASCADE;
  DROP TABLE "payload"."_departments_publications_v_version_publications" CASCADE;
  DROP TABLE "payload"."_departments_publications_v" CASCADE;
  DROP TABLE "payload"."departments_subjects_subjects" CASCADE;
  DROP TABLE "payload"."departments_subjects" CASCADE;
  DROP TABLE "payload"."_departments_curriculum_v_version_branches" CASCADE;
  DROP TABLE "payload"."_departments_curriculum_v" CASCADE;
  DROP TABLE "payload"."syllabus_documents_regulations" CASCADE;
  DROP TABLE "payload"."syllabus_documents_complete_pdfs" CASCADE;
  DROP TABLE "payload"."syllabus_documents_fallback_pdfs" CASCADE;
  DROP TABLE "payload"."syllabus_documents" CASCADE;
  DROP TABLE "payload"."syllabus_aiml_courses" CASCADE;
  DROP TABLE "payload"."syllabus_aiml_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_aiml" CASCADE;
  DROP TABLE "payload"."_syllabus_eee_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_eee_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_eee_v" CASCADE;
  DROP TABLE "payload"."about_quick_nav_tabs" CASCADE;
  DROP TABLE "payload"."about_quick_nav_jump_links" CASCADE;
  DROP TABLE "payload"."about_quick_nav" CASCADE;
  DROP TABLE "payload"."_site_chatbot_v_version_questions" CASCADE;
  DROP TABLE "payload"."_site_chatbot_v_version_quick_links" CASCADE;
  DROP TABLE "payload"."_site_chatbot_v_version_page_buttons" CASCADE;
  DROP TABLE "payload"."_site_chatbot_v" CASCADE;
  DROP TABLE "payload"."_site_search_v_version_suggestions" CASCADE;
  DROP TABLE "payload"."_site_search_v_version_quick_links" CASCADE;
  DROP TABLE "payload"."_site_search_v" CASCADE;
  DROP TABLE "payload"."_site_not_found_v" CASCADE;
  DROP TABLE "payload"."admissions_fee_structure_b2_columns" CASCADE;
  DROP TABLE "payload"."admissions_fee_structure_b2_rows" CASCADE;
  DROP TABLE "payload"."admissions_fee_structure_b3_items" CASCADE;
  DROP TABLE "payload"."admissions_fee_structure_b4_items" CASCADE;
  DROP TABLE "payload"."admissions_fee_structure" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b5_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b7_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b9_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b11_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b13_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v_version_b15_items" CASCADE;
  DROP TABLE "payload"."_campus_sports_v" CASCADE;
  DROP TABLE "payload"."campus_cafeteria_b2_items" CASCADE;
  DROP TABLE "payload"."campus_cafeteria" CASCADE;
  DROP TYPE "payload"."enum_iqac_policies_status";
  DROP TYPE "payload"."enum__about_disclosures_v_version_status";
  DROP TYPE "payload"."enum__academics_quick_nav_v_version_status";
  DROP TYPE "payload"."enum_research_quick_nav_status";
  DROP TYPE "payload"."enum__research_committees_v_version_status";
  DROP TYPE "payload"."enum__research_scholars_v_version_status";
  DROP TYPE "payload"."enum__research_doctoral_faculty_v_version_status";
  DROP TYPE "payload"."enum_examinations_menu_status";
  DROP TYPE "payload"."enum_campus_transport_status";
  DROP TYPE "payload"."enum__clubs_list_v_version_status";
  DROP TYPE "payload"."enum_clubs_memories_status";
  DROP TYPE "payload"."enum_clubs_came_status";
  DROP TYPE "payload"."enum__clubs_ewb_v_version_status";
  DROP TYPE "payload"."enum__clubs_scope_v_version_status";
  DROP TYPE "payload"."enum__clubs_robotics_v_version_status";
  DROP TYPE "payload"."enum__student_life_sports_v_version_status";
  DROP TYPE "payload"."enum__departments_profile_v_version_status";
  DROP TYPE "payload"."enum_departments_labs_status";
  DROP TYPE "payload"."enum__departments_achievements_v_version_status";
  DROP TYPE "payload"."enum__departments_publications_v_version_status";
  DROP TYPE "payload"."enum_departments_subjects_status";
  DROP TYPE "payload"."enum__departments_curriculum_v_version_status";
  DROP TYPE "payload"."enum_syllabus_documents_status";
  DROP TYPE "payload"."enum_syllabus_aiml_status";
  DROP TYPE "payload"."enum__syllabus_eee_v_version_status";
  DROP TYPE "payload"."enum_about_quick_nav_status";
  DROP TYPE "payload"."enum__site_chatbot_v_version_status";
  DROP TYPE "payload"."enum__site_search_v_version_status";
  DROP TYPE "payload"."enum__site_not_found_v_version_status";
  DROP TYPE "payload"."enum_admissions_fee_structure_status";
  DROP TYPE "payload"."enum__campus_sports_v_version_status";
  DROP TYPE "payload"."enum_campus_cafeteria_status";`)
}
