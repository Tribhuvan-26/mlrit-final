import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Tables for every page section. Only adds. Split in parts, each in its own
 * transaction: all of it at once needs more locks than the live database has.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum__iqac_minutes_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_disclosures_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_academics_quick_nav_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__placements_shared_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_about_rdc_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_committees_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_scholars_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_doctoral_faculty_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_publications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_entrepreneurship_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_list_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_apex_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_ewb_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_scope_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_robotics_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_student_life_sports_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_profile_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_objectives_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_achievements_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_publications_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_committees_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_curriculum_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_cse_ds_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_eee_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_aeronautical_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__admissions_mlrit_story_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_site_chatbot_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_site_search_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_site_not_found_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_messages_dean_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__admissions_how_to_apply_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_campus_sports_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."home_placements_featured_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_best_practices_practice_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_iqac_overview_v_version_functions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_nba_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"val" varchar,
  	"sub" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_certificates_v_version_certificate_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"timeline" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_coe_milestone_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"event" varchar,
  	"note" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_contact_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"name" varchar,
  	"purpose" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"is_toll_free" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_overview_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_vision_mission_v_version_value_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_b_category_info_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fees_payment_modes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mode" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_campus_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_safety_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"points" varchar,
  	"links" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_facilities_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_closing_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_placements_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_innovation_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_clubs_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_most_read_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_newsletters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_recent_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"meta" varchar,
  	"img" varchar,
  	"href" varchar,
  	"dek" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."departments_pg_specialisations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_downloads_v_version_form_list" (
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
  CREATE TABLE "payload"."examinations_notifications_notification_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"category" varchar,
  	"date" varchar,
  	"is_new" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_pyqs_v_version_pg_papers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_student_verifications_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_timetable_internal_v_version_timetables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"programme" varchar,
  	"regulation" varchar,
  	"period" varchar,
  	"is_current" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_drives_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_placements_global_certification_v_version_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_overview_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_research_support_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"purpose" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_overview_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_overview_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_b_category_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_instructions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_support_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"designation" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_support_v_version_enquiry_phones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_by_degree_criteria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"exam" varchar,
  	"qualification" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_syllabus_semesters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_syllabus_v_version_full_syllabuses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"department" varchar,
  	"heading" varchar,
  	"title" varchar,
  	"details" varchar,
  	"file" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_alumni_v_version_countries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"flag" varchar,
  	"lat" numeric,
  	"lon" numeric,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_faculty_profile_v_version_department_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_policies_conduct_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_policies_v_version_conduct_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_minutes_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_minutes_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'IQAC',
  	"version_header_title" varchar DEFAULT 'IQAC MoM',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'Minutes of Internal Quality Assurance Cell meetings, published academic year-wise.',
  	"version_heading" varchar DEFAULT 'Minutes of Meeting',
  	"version_intro" varchar DEFAULT 'Download the minutes of each IQAC meeting by academic year.',
  	"version_open_label" varchar DEFAULT 'Open →',
  	"version__status" "payload"."enum__iqac_minutes_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."about_disclosures_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_disclosures" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'Governance',
  	"header_title" varchar DEFAULT 'Mandatory Disclosures',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'AICTE mandatory disclosure documents and institutional publications, published year-wise.',
  	"heading" varchar DEFAULT 'Disclosure Documents',
  	"intro" varchar DEFAULT 'Official disclosure filings hosted on the institutional file server.',
  	"open_label" varchar DEFAULT 'Open →',
  	"_status" "payload"."enum_about_disclosures_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."academics_quick_nav_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."academics_quick_nav_section_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"anchor" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."academics_quick_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_academics_quick_nav_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_placements_shared_v_version_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_shared_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_contact_name" varchar DEFAULT 'Ravi Chandra.P',
  	"version_contact_designation" varchar DEFAULT 'Head-Placements & Industry Relations',
  	"version_mobile_label" varchar DEFAULT 'Mobile:',
  	"version_mobile" varchar DEFAULT '98499 91299',
  	"version_dial_number" varchar DEFAULT '+919849991299',
  	"version_email_label" varchar DEFAULT 'Email:',
  	"version_email" varchar DEFAULT 'ravichandra@mlrinstitutions.ac.in',
  	"version__status" "payload"."enum__placements_shared_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_about_rdc_v_version_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_about_rdc_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_about_rdc_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT '01 · About the R&D Cell',
  	"version_title_lead" varchar DEFAULT 'An independent cell, nurturing research',
  	"version_title_accent" varchar DEFAULT 'across the institute.',
  	"version_quote" varchar DEFAULT 'We focus on need-based technology — research that solves a real problem, for industry, society, or students.',
  	"version_quote_by" varchar DEFAULT 'MLRIT R&D Cell',
  	"version__status" "payload"."enum__research_about_rdc_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_committees_committees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"description" varchar,
  	"duties" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_committees" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT '03 · Committees',
  	"title_lead" varchar DEFAULT 'Research is guided by',
  	"title_accent" varchar DEFAULT 'two committees.',
  	"intro" varchar DEFAULT 'The Research Advisory Committee and the Research Ethics Committee together set the direction, review quality, and uphold standards for all research activity at MLRIT.',
  	"_status" "payload"."enum_research_committees_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_scholars_b4_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_scholars_b4_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"c4" varchar,
  	"c5" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_scholars_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_scholars" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'About the Cohort',
  	"b1_title" varchar DEFAULT 'Doctoral research',
  	"b1_italic" varchar DEFAULT 'at MLRIT.',
  	"b2_text" varchar DEFAULT 'Scholars enrol under JNTU Hyderabad’s Ph.D. regulations, collaborating with recognised supervisors across six departments: CSE, ECE, Mechanical, Electrical and Electronics, Management Studies, and Humanities and Sciences.',
  	"b3_text" varchar DEFAULT 'The R&D Cell manages progress via annual seminars, supports thesis submissions, and provides travel grants for scholars to attend international conferences.',
  	"b4_caption" varchar DEFAULT 'Department-wise distribution of registered research scholars.',
  	"b5_eyebrow" varchar DEFAULT 'Joining as a Scholar',
  	"b5_title" varchar DEFAULT 'What it takes',
  	"b5_italic" varchar DEFAULT 'to enrol.',
  	"_status" "payload"."enum_research_scholars_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_doctoral_faculty_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_doctoral_faculty_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_doctoral_faculty_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_doctoral_faculty_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_doctoral_faculty" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'CSE',
  	"b1_title" varchar DEFAULT 'Computer Science',
  	"b1_italic" varchar DEFAULT '& Engineering',
  	"b3_eyebrow" varchar DEFAULT 'ECE',
  	"b3_title" varchar DEFAULT 'Electronics &',
  	"b3_italic" varchar DEFAULT 'Communication',
  	"b5_eyebrow" varchar DEFAULT 'Mechanical',
  	"b5_title" varchar DEFAULT 'Mechanical',
  	"b5_italic" varchar DEFAULT 'Engineering',
  	"b7_eyebrow" varchar DEFAULT 'EEE · MBA · H&S',
  	"b7_title" varchar DEFAULT 'Other',
  	"b7_italic" varchar DEFAULT 'departments',
  	"_status" "payload"."enum_research_doctoral_faculty_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_publications_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_publications_v_version_b5_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_publications_v_version_b5_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_publications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_src" varchar DEFAULT '/images/research/publications-research.jpeg',
  	"version_b1_alt" varchar DEFAULT 'MLRIT research profile infographic showing Scopus publications and citations, h-index progression, Web of Science publications, patents, and funded projects, snapshot as on 16 September 2026.',
  	"version_b2_eyebrow" varchar DEFAULT '2025',
  	"version_b2_title" varchar DEFAULT '120+ papers',
  	"version_b2_italic" varchar DEFAULT 'across five departments.',
  	"version_b4_eyebrow" varchar DEFAULT 'Year-wise',
  	"version_b4_title" varchar DEFAULT 'Publication counts',
  	"version_b4_italic" varchar DEFAULT 'since 2016.',
  	"version_b6_eyebrow" varchar DEFAULT 'Faculty Note',
  	"version_b6_title" varchar DEFAULT 'Add your',
  	"version_b6_italic" varchar DEFAULT 'publication.',
  	"version_b7_text" varchar DEFAULT 'Faculty should send citations and publication PDFs to research@mlrit.ac.in. Submissions may qualify for the Research Incentive Scheme.',
  	"version_b8_label" varchar DEFAULT 'Submit a Publication',
  	"version_b8_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"version__status" "payload"."enum__research_publications_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_entrepreneurship_v_version_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_entrepreneurship_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'Approach',
  	"version_b1_title" varchar DEFAULT 'From idea',
  	"version_b1_italic" varchar DEFAULT 'to enterprise.',
  	"version_b2_text" varchar DEFAULT 'MLRIT operates an Innovation and Entrepreneurship programme designed to guide startup concepts from initial conception through formal incorporation. The Innovation Cell, IPFC, and R&D Cell collaborate to deliver mentorship, intellectual-property safeguards, laboratory access, and investor connections.',
  	"version_b3_text" varchar DEFAULT 'Every venture that walks out of MLRIT carries IP we helped protect, a mentor we helped find, and a pitch we helped sharpen.',
  	"version_b3_attribution" varchar DEFAULT 'MLRIT Innovation Cell',
  	"version_b4_eyebrow" varchar DEFAULT 'Support',
  	"version_b4_title" varchar DEFAULT 'What students and faculty',
  	"version_b4_italic" varchar DEFAULT 'can access.',
  	"version_b6_eyebrow" varchar DEFAULT 'Backed by policy',
  	"version_b6_title" varchar DEFAULT 'Innovation and',
  	"version_b6_italic" varchar DEFAULT 'Entrepreneurship Policy.',
  	"version_b7_text" varchar DEFAULT 'The institute’s policy establishes operational guidelines for student and faculty ventures — addressing IP ownership, equity participation in spin-offs, faculty entrepreneur-leave provisions, and facility-usage rules. The complete policy document is available in the Policies and Forms library.',
  	"version_b8_label" varchar DEFAULT 'Open the Policy Library',
  	"version_b8_href" varchar DEFAULT '/research/policies',
  	"version__status" "payload"."enum__research_entrepreneurship_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_list_clubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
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
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_list" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_clubs_list_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_events_v_version_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"title" varchar,
  	"tag" varchar,
  	"blurb" varchar,
  	"poster" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__clubs_events_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_clubs_apex_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_apex_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_apex_v_version_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"video" varchar,
  	"poster" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_apex_v_version_memories" (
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
  CREATE TABLE "payload"."_clubs_apex_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/apex-hero.mp4',
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · APEX · Esports & Game Development',
  	"version_scroll_label" varchar DEFAULT 'Scroll',
  	"version_quote" varchar DEFAULT 'Not here to take part. Here to take over.',
  	"version_quote_eyebrow" varchar DEFAULT 'APEX · MLRIT',
  	"version_about_heading" varchar DEFAULT 'What is APEX?',
  	"version_about_text" varchar DEFAULT 'APEX MLRIT is a student-led esports and game development community. Established March 2024, it brings players, developers, designers and storytellers into one active gaming culture on the Dundigal campus. The club runs Valorant, BGMI, FIFA and multi-title events — bootcamps, casting, production and content collabs. Members ship real mobile, PC and VR games on Unity, Unreal Engine and Godot. Others film, cast or run the media desk for the tournament next week. We build teams, scrim regularly and climb leaderboards. Inclusive, respectful and hype — we celebrate wins, share highlights and make friends for life.',
  	"version_how_eyebrow" varchar DEFAULT 'How it works',
  	"version_how_heading" varchar DEFAULT 'Five domains. One community.',
  	"version_book_mark" varchar DEFAULT 'APEX · MLRIT',
  	"version_cover_title" varchar DEFAULT 'What
  We Do?',
  	"version_cover_text" varchar DEFAULT 'Five domains of game and interactive media — from development to storytelling.',
  	"version_open_hint" varchar DEFAULT 'Click to open',
  	"version_prev_hint" varchar DEFAULT '← prev',
  	"version_next_hint" varchar DEFAULT 'next →',
  	"version_close_hint" varchar DEFAULT 'close →',
  	"version_collection_number" varchar DEFAULT '02',
  	"version_collection_heading" varchar DEFAULT 'Collection',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from APEX',
  	"version_memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"version__status" "payload"."enum__clubs_apex_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_ewb_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_ewb_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_ewb_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_ewb_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_ewb" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/ewb-hero.mp4',
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · EWB-IUCEE-IEEE · Student Chapter',
  	"scroll_label" varchar DEFAULT 'Scroll',
  	"quote" varchar DEFAULT 'Engineering Ideas. Empowering Communities. Creating Change.',
  	"quote_eyebrow" varchar DEFAULT 'EWB · IUCEE · IEEE · MLRIT',
  	"about_heading" varchar DEFAULT 'What is EWB?',
  	"about_text" varchar DEFAULT 'The EWB-IUCEE-IEEE MLRIT Student Chapter began in 2016 as IUCEE-SPEED, a student-driven platform for learning beyond the classroom. In 2020 it evolved into the EWB-IUCEE Chapter focused on UN Sustainable Development Goals, sustainability, and community-oriented engineering. In 2024, the chapter collaborated with the IEEE Student Branch, expanding into technical events, innovation, and industry interactions. Today it is a student-led platform that transforms ideas into action through design thinking, entrepreneurship, sustainability initiatives, and technical learning.',
  	"how_eyebrow" varchar DEFAULT 'How it works',
  	"how_heading" varchar DEFAULT 'Four domains. One chapter.',
  	"book_mark" varchar DEFAULT 'EWB · MLRIT',
  	"cover_title" varchar DEFAULT 'What
  We Do?',
  	"cover_text" varchar DEFAULT 'Four domains of sustainable engineering — from real-world builds to global networks.',
  	"open_hint" varchar DEFAULT 'Click to open',
  	"prev_hint" varchar DEFAULT '← prev',
  	"next_hint" varchar DEFAULT 'next →',
  	"close_hint" varchar DEFAULT 'close →',
  	"collection_number" varchar DEFAULT '02',
  	"collection_heading" varchar DEFAULT 'Collection',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Moments from EWB',
  	"memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"_status" "payload"."enum_clubs_ewb_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."clubs_scope_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_scope_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_scope_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_scope_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_scope_tool_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_scope" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/scope-hero.mp4',
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · SCOPE · School of Programming Excellence',
  	"scroll_label" varchar DEFAULT 'Scroll',
  	"quote" varchar DEFAULT 'We don''t just run events. We build platforms.',
  	"quote_eyebrow" varchar DEFAULT 'SCOPE · MLRIT',
  	"about_heading" varchar DEFAULT 'What is SCOPE?',
  	"about_text" varchar DEFAULT 'SCOPE Club is a student-led technical community at MLR Institute of Technology, built around coding, curiosity, problem-solving, and learning by doing. It goes beyond classroom learning — connecting students with peers and mentors across AI, open source, web & app development, game development, and other emerging technologies, and giving them an official platform for guidance, networking, and growth beyond campus boundaries.',
  	"how_eyebrow" varchar DEFAULT 'How it works',
  	"how_heading" varchar DEFAULT 'Six domains. One community.',
  	"book_mark" varchar DEFAULT 'SCOPE · MLRIT',
  	"cover_title" varchar DEFAULT 'What
  We Do?',
  	"cover_text" varchar DEFAULT 'Six domains of technical learning — from workshops to career exposure.',
  	"open_hint" varchar DEFAULT 'Click to open',
  	"prev_hint" varchar DEFAULT '← prev',
  	"next_hint" varchar DEFAULT 'next →',
  	"close_hint" varchar DEFAULT 'close →',
  	"collection_number" varchar DEFAULT '02',
  	"collection_heading" varchar DEFAULT 'Collection',
  	"recap_label" varchar DEFAULT 'View recap ↗',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Moments from Zenith',
  	"memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"tool_eyebrow" varchar DEFAULT 'What SCOPE Built',
  	"tool_name" varchar DEFAULT 'CodeStats',
  	"tool_tagline" varchar DEFAULT 'Sharpen every line of code.',
  	"tool_text" varchar DEFAULT 'CodeStats is an in-house coding assessment platform built by SCOPE Club for MLR Institute of Technology. Students take coding assessments, join cohorts, practice in the arena, and track how their coding performance improves over time — exclusively for the MLRIT community, with dashboards for scheduling assessments, managing cohorts, and reviewing every submission.',
  	"tool_button" varchar DEFAULT 'Visit CodeStats ↗',
  	"tool_link" varchar DEFAULT 'https://scope.mlrit.ac.in/',
  	"_status" "payload"."enum_clubs_scope_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."clubs_robotics_objectives" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_collaborations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"full_name" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"type" varchar,
  	"date" varchar,
  	"description" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_robotics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"instagram_link" varchar DEFAULT 'https://www.instagram.com/mlrit_robotic_club/',
  	"linkedin_link" varchar DEFAULT 'https://www.linkedin.com/company/mlrit_robotic_club/',
  	"hero_image" varchar DEFAULT '/images/clubs/robotics-hero.png',
  	"logo" varchar DEFAULT '/images/clubs/robotics-logo.png',
  	"hero_title" varchar DEFAULT 'ROBOTICS',
  	"hero_title_accent" varchar DEFAULT 'CLUB',
  	"hero_tagline" varchar DEFAULT 'ECE Department · MLR Institute of Technology',
  	"follow_button" varchar DEFAULT 'Follow on Instagram',
  	"floating_button" varchar DEFAULT 'Robotics Club',
  	"about_eyebrow" varchar DEFAULT 'About the Club',
  	"about_heading" varchar DEFAULT 'What is the',
  	"about_heading_accent" varchar DEFAULT 'Robotics Club?',
  	"about" varchar DEFAULT 'The Robotics Club is a platform for students to explore emerging technologies and transform their ideas into practical engineering solutions. Through workshops, projects, competitions, and collaborations, the club prepares students to address real-world engineering challenges.',
  	"tagline" varchar DEFAULT 'Passionate innovators exploring Robotics, AI, Embedded Systems, and Automation through hands-on learning.',
  	"objectives_heading" varchar DEFAULT 'Key Objectives',
  	"collaborations_heading" varchar DEFAULT 'Collaborations',
  	"achievements_heading" varchar DEFAULT 'Achievements &',
  	"achievements_heading_accent" varchar DEFAULT 'Recognition',
  	"activities_eyebrow" varchar DEFAULT 'What We Do',
  	"activities_heading" varchar DEFAULT 'Build. Compete.',
  	"activities_heading_accent" varchar DEFAULT 'Innovate.',
  	"projects_heading" varchar DEFAULT 'Notable Projects',
  	"events_eyebrow" varchar DEFAULT 'Events',
  	"events_heading" varchar DEFAULT 'Our Flagship',
  	"events_heading_accent" varchar DEFAULT 'Events',
  	"events_note" varchar DEFAULT 'Academic Year 2026–2027 · Tentative schedule subject to change',
  	"view_featured_label" varchar DEFAULT 'View Event',
  	"view_label" varchar DEFAULT 'View',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Built together.',
  	"memory_heading_accent" varchar DEFAULT 'Remembered always.',
  	"closing_eyebrow" varchar DEFAULT 'Connect with us',
  	"closing_heading" varchar DEFAULT 'Curious about',
  	"closing_heading_accent" varchar DEFAULT 'Robotics?',
  	"closing_text" varchar DEFAULT 'Join a club meeting, follow us on Instagram, or walk up to the ECE labs. Everyone is welcome — first year or final year.',
  	"instagram_button" varchar DEFAULT 'Instagram',
  	"linkedin_button" varchar DEFAULT 'LinkedIn',
  	"all_clubs_button" varchar DEFAULT 'All Clubs & Societies',
  	"_status" "payload"."enum_clubs_robotics_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."student_life_sports_hero_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_motto_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_legacy_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_sports" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"facility" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_more_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sport" varchar,
  	"image" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_quota_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_quota_docs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"file" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_trainers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_accolades" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"sport" varchar,
  	"level" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports_closing_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_sports" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/sports.mp4',
  	"hero_title" varchar DEFAULT 'Sports at MLRIT',
  	"hero_tagline" varchar DEFAULT '12 disciplines · Floodlit cricket · Champions since 2005',
  	"hero_button" varchar DEFAULT 'Virtual Tour',
  	"hero_button_link" varchar DEFAULT '/student-life/discover-mlr',
  	"goal_label" varchar DEFAULT 'Goal',
  	"goal_title" varchar DEFAULT 'Sportsmanship & Teamwork',
  	"goal_text" varchar DEFAULT 'To inculcate the spirit of sportsmanship and teamwork among the students of MLR Institute of Technology.',
  	"motto_label" varchar DEFAULT 'Motto',
  	"legacy_label" varchar DEFAULT 'Our Legacy',
  	"sports_label" varchar DEFAULT 'Sports Offered',
  	"sports_heading" varchar DEFAULT '12 disciplines.',
  	"sports_italic" varchar DEFAULT 'One campus.',
  	"view_photos" varchar DEFAULT 'View photos',
  	"gallery_title_end" varchar DEFAULT 'Facilities',
  	"quota_label" varchar DEFAULT 'Sports Quota',
  	"quota_heading" varchar DEFAULT 'Seats reserved for',
  	"quota_italic" varchar DEFAULT 'athletes.',
  	"doc_view_label" varchar DEFAULT 'View',
  	"doc_download_label" varchar DEFAULT 'PDF',
  	"trainers_label" varchar DEFAULT 'Coaching Staff',
  	"trainers_heading" varchar DEFAULT 'The people who',
  	"trainers_italic" varchar DEFAULT 'build champions.',
  	"accolades_label" varchar DEFAULT 'Sports Accolades',
  	"accolades_heading" varchar DEFAULT 'Our athletes.',
  	"accolades_italic" varchar DEFAULT 'Our pride.',
  	"trophy_image" varchar DEFAULT '/images/sports/trophy-cabinet.png',
  	"trophy_alt" varchar DEFAULT 'MLRIT trophy cabinet — decades of sports achievements',
  	"closing_quote" varchar DEFAULT 'The discipline, focus, and resilience you build on the field follow you into every career you choose.',
  	"_status" "payload"."enum_student_life_sports_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."departments_profile_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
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
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_profile" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_profile_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_objectives_v_version_peos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"code" varchar,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_objectives_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_objectives_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_achievements_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"title" varchar,
  	"desc" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_achievements_roll_of_honour" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"year" varchar,
  	"name" varchar,
  	"achievement" varchar,
  	"score" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_achievements" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_achievements_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."departments_publications_publications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"title" varchar,
  	"authors" varchar,
  	"journal" varchar,
  	"year" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_publications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_publications_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_committees_v_version_committees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"tag" varchar,
  	"name" varchar,
  	"members" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_committees_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_committees_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_curriculum_branches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"code" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_curriculum" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Curriculum',
  	"pdfs_heading" varchar DEFAULT 'Syllabus PDFs',
  	"pdfs_empty" varchar DEFAULT 'Complete syllabus PDFs for this programme will be published here soon.',
  	"complete_syllabus" varchar DEFAULT '{regulation} Complete Syllabus',
  	"view" varchar DEFAULT 'View',
  	"download" varchar DEFAULT 'Download',
  	"catalog_heading" varchar DEFAULT 'Online Course Catalog',
  	"catalog_title" varchar DEFAULT '{regulation} Course Catalog',
  	"catalog_meta" varchar DEFAULT '{regulation} · all semesters',
  	"catalog_open" varchar DEFAULT 'Open ↗',
  	"subjects_heading" varchar DEFAULT 'Subject-wise Syllabus',
  	"subjects_empty" varchar DEFAULT 'Subject-wise data for {regulation} hasn''t been published yet.',
  	"year_semester" varchar DEFAULT 'Year {year} · Semester {semester}',
  	"semester_title" varchar DEFAULT 'Semester {semester}',
  	"code_column" varchar DEFAULT 'Code',
  	"subject_column" varchar DEFAULT 'Subject',
  	"pdf_column" varchar DEFAULT 'PDF',
  	"view_subject" varchar DEFAULT 'View ↗',
  	"first_year_intro" varchar DEFAULT 'Every B.Tech branch shares a common first year — mathematics, sciences, programming and communication — delivered by the Department of Humanities and Sciences. Select a branch below to view its Year 1 syllabus.',
  	"branch_heading" varchar DEFAULT 'Branch',
  	"showing_before" varchar DEFAULT 'Showing Year 1 of the',
  	"showing_after" varchar DEFAULT 'syllabus.',
  	"first_year_pdf_title" varchar DEFAULT '{branch} Complete Syllabus',
  	"first_year_pdf_meta" varchar DEFAULT 'Full 4-year programme document',
  	"first_year_heading" varchar DEFAULT 'Year 1 — Subject-wise Syllabus',
  	"mba_heading" varchar DEFAULT 'Syllabus',
  	"mba_title" varchar DEFAULT 'MBA R25 Syllabus',
  	"mba_meta" varchar DEFAULT '2025 regulation · Word document',
  	"mba_file" varchar DEFAULT '/syllabus/mba-r25-syllabus.docx',
  	"_status" "payload"."enum_departments_curriculum_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_cse_ds_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_cse_ds_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_cse_ds_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_cse_ds_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_eee_courses" (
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
  CREATE TABLE "payload"."syllabus_eee_older_courses" (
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
  CREATE TABLE "payload"."syllabus_eee" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_eee_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_aeronautical_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_aeronautical_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_aeronautical_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_aeronautical_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_admissions_mlrit_story_v_version_letters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"letter" varchar,
  	"label" varchar,
  	"desc" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_mlrit_story_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__admissions_mlrit_story_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."site_chatbot_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_chatbot_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_chatbot_page_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_chatbot" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'MLRIT Assistant',
  	"tagline" varchar DEFAULT 'Your Digital Campus Assistant',
  	"emblem" varchar DEFAULT '/assets/mlrit-emblem.png',
  	"greeting" varchar DEFAULT 'I''m **MLRIT Assistant**. How can I help you?',
  	"placeholder" varchar DEFAULT 'Ask about MLRIT…',
  	"disclaimer" varchar DEFAULT 'MLRIT Assistant may occasionally make mistakes',
  	"shortcut_lead" varchar DEFAULT 'Press',
  	"shortcut_tail" varchar DEFAULT 'to toggle',
  	"unavailable" varchar DEFAULT 'MLRIT Assistant is currently unavailable. Please try again shortly.',
  	"retry_label" varchar DEFAULT 'Retry',
  	"new_message_label" varchar DEFAULT 'New message',
  	"view_prefix" varchar DEFAULT 'View',
  	"view_page" varchar DEFAULT 'View Page',
  	"view_department" varchar DEFAULT 'View Department',
  	"view_faculty" varchar DEFAULT 'View Faculty Profile',
  	"faculty_label" varchar DEFAULT 'Faculty',
  	"labs_label" varchar DEFAULT 'Laboratories',
  	"_status" "payload"."enum_site_chatbot_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."site_search_suggestions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_search_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"placeholder" varchar DEFAULT 'Search pages, departments, news…',
  	"filter_all" varchar DEFAULT 'All',
  	"filter_pages" varchar DEFAULT 'Pages',
  	"filter_departments" varchar DEFAULT 'Depts',
  	"filter_faculty" varchar DEFAULT 'Faculty',
  	"filter_labs" varchar DEFAULT 'Labs',
  	"filter_news" varchar DEFAULT 'News',
  	"result_singular" varchar DEFAULT 'result',
  	"result_plural" varchar DEFAULT 'results',
  	"empty_title" varchar DEFAULT 'No results found',
  	"empty_text" varchar DEFAULT 'No matches for',
  	"suggestions_title" varchar DEFAULT 'Try searching for',
  	"quick_links_title" varchar DEFAULT 'Quick Links',
  	"tip_lead" varchar DEFAULT 'Use',
  	"tip_navigate" varchar DEFAULT 'to navigate,',
  	"tip_open" varchar DEFAULT 'to open,',
  	"tip_close" varchar DEFAULT 'to close',
  	"_status" "payload"."enum_site_search_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."site_not_found" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar DEFAULT '404',
  	"title" varchar DEFAULT 'Page not found',
  	"message" varchar DEFAULT 'The page you''re looking for doesn''t exist or has been moved.',
  	"button_label" varchar DEFAULT 'Go home',
  	"button_href" varchar DEFAULT '/',
  	"_status" "payload"."enum_site_not_found_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_messages_dean_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'Academic excellence at MLRIT is not a slogan — it is a practice. Outcome-Based Education, regular curriculum review with industry experts, and a culture of measurable assessment combine to produce graduates ready for the world they will shape.',
  	"version_b1_attribution" varchar DEFAULT 'Dr. V. Radhika Devi',
  	"version_b1_role" varchar DEFAULT 'Director, MLR Institute of Technology',
  	"version_b2_text" varchar DEFAULT 'The Dean''s office anchors curriculum design, examination governance, and Programme Outcome (PO) attainment across every department. Through autonomous status, MLRIT now refreshes regulations on a rolling cycle — keeping the curriculum aligned with what industry needs next.',
  	"version_b3_label" varchar DEFAULT 'Open the academics overview →',
  	"version_b3_href" varchar DEFAULT '/academics',
  	"version__status" "payload"."enum__about_messages_dean_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_admissions_how_to_apply_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_how_to_apply_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_how_to_apply_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_how_to_apply_v_version_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_how_to_apply_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'Admissions to MLRIT are managed through TS-EAMCET (B.Tech), GATE / TS-PGECET (M.Tech) and TS-ICET (MBA). 30% of B.Tech seats are filled under Management Quota.',
  	"version_b3_title" varchar DEFAULT 'Documents required at reporting',
  	"version__status" "payload"."enum__admissions_how_to_apply_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."campus_sports_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b11_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b13_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports_b15_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_sports" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'Sports play an important role in shaping the personality and fitness of every MLRIT student. Since its founding in 2005, the institute has fielded undisputed champions in volleyball, badminton, kabaddi, basketball and cricket — backed by sporting environments built to global standards.',
  	"b2_text" varchar DEFAULT 'A world-class indoor stadium spans more than 26,000 sq. ft. across two floors, with a gallery seating up to 1,000 people. It houses 10 badminton courts, a table-tennis hall with 20 tables, and a fully-equipped gym with modern strength equipment. The same stadium makes room for 4 snooker tables, space for 6+ carom boards, a squash court, a dedicated fencing hall, and Zumba and meditation halls — plus guest accommodation across 32 rooms.',
  	"b3_text" varchar DEFAULT 'Outdoors, MLRIT fields two volleyball courts, a throwball court, a basketball court, two kabaddi courts, a kho-kho field, a football field and an athletic track. The dedicated cricket ground is equipped with four floodlights delivering 77,000 watts of lighting, enabling matches to continue after dark.',
  	"b6_eyebrow" varchar DEFAULT 'Facilities',
  	"b6_title" varchar DEFAULT 'Sports offered',
  	"b6_italic" varchar DEFAULT 'at MLRIT.',
  	"b7_video" varchar DEFAULT '/videos/sports.mp4',
  	"b8_eyebrow" varchar DEFAULT 'Coaching Staff',
  	"b8_title" varchar DEFAULT 'Sports',
  	"b8_italic" varchar DEFAULT 'trainers.',
  	"b10_eyebrow" varchar DEFAULT 'Sports Accolades',
  	"b10_title" varchar DEFAULT 'Champions',
  	"b10_italic" varchar DEFAULT 'in the making.',
  	"b12_eyebrow" varchar DEFAULT 'Sports Quota',
  	"b12_title" varchar DEFAULT 'Seats reserved for',
  	"b12_italic" varchar DEFAULT 'athletes.',
  	"b14_eyebrow" varchar DEFAULT 'Sports Life',
  	"b14_title" varchar DEFAULT 'Activities &',
  	"b14_italic" varchar DEFAULT 'benefits.',
  	"b16_text" varchar DEFAULT 'Every academic year, MLRIT publishes a consolidated sports-achievements record spanning inter-university, state, national and international-level results across every sport the institute fields teams in.',
  	"b17_label" varchar DEFAULT 'Explore Clubs & Societies →',
  	"b17_href" varchar DEFAULT '/campus/clubs',
  	"_status" "payload"."enum_campus_sports_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  ALTER TABLE "payload"."home_placements_featured_points" ADD CONSTRAINT "home_placements_featured_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_placements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_best_practices_practice_cards" ADD CONSTRAINT "iqac_best_practices_practice_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_best_practices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_overview_v_version_functions" ADD CONSTRAINT "_iqac_overview_v_version_functions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_nba_facts" ADD CONSTRAINT "iqac_nba_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_nba"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_certificates_v_version_certificate_list" ADD CONSTRAINT "_examinations_certificates_v_version_certificate_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_certificates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_coe_milestone_list" ADD CONSTRAINT "examinations_coe_milestone_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_coe"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_contact_v_version_contacts" ADD CONSTRAINT "_examinations_contact_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_overview_v_version_stats" ADD CONSTRAINT "_about_overview_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_vision_mission_v_version_value_names" ADD CONSTRAINT "_about_vision_mission_v_version_value_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_vision_mission_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_b_category_info_cards" ADD CONSTRAINT "admissions_b_category_info_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_b_category"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fees_payment_modes" ADD CONSTRAINT "admissions_fees_payment_modes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_campus_stats" ADD CONSTRAINT "admissions_why_mlrit_campus_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_safety_cards" ADD CONSTRAINT "admissions_why_mlrit_safety_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_facilities_points" ADD CONSTRAINT "admissions_why_mlrit_facilities_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_closing_links" ADD CONSTRAINT "admissions_why_mlrit_closing_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_placements_logos" ADD CONSTRAINT "_admissions_why_mlrit_v_version_placements_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_innovation_links" ADD CONSTRAINT "_admissions_why_mlrit_v_version_innovation_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_clubs_photos" ADD CONSTRAINT "_admissions_why_mlrit_v_version_clubs_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_most_read_stories" ADD CONSTRAINT "chronicles_overview_most_read_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_newsletters" ADD CONSTRAINT "chronicles_overview_newsletters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_recent_stories" ADD CONSTRAINT "_chronicles_overview_v_version_recent_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_pg_specialisations" ADD CONSTRAINT "departments_pg_specialisations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_pg"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_downloads_v_version_form_list" ADD CONSTRAINT "_examinations_downloads_v_version_form_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_downloads_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_notifications_notification_list" ADD CONSTRAINT "examinations_notifications_notification_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_pyqs_v_version_pg_papers" ADD CONSTRAINT "_examinations_pyqs_v_version_pg_papers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_pyqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_student_verifications_use_cases" ADD CONSTRAINT "examinations_student_verifications_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_student_verifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_timetable_internal_v_version_timetables" ADD CONSTRAINT "_examinations_timetable_internal_v_version_timetables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_timetable_internal_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_drives_photos" ADD CONSTRAINT "placements_drives_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_drives"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_global_certification_v_version_why_cards" ADD CONSTRAINT "_placements_global_certification_v_version_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_global_certification_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_overview_reasons" ADD CONSTRAINT "placements_overview_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_support_v_version_contacts" ADD CONSTRAINT "_research_support_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_overview_stats" ADD CONSTRAINT "admissions_overview_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_overview_v_version_stats" ADD CONSTRAINT "_admissions_overview_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_steps" ADD CONSTRAINT "admissions_counselling_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_b_category_steps" ADD CONSTRAINT "admissions_counselling_b_category_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_instructions" ADD CONSTRAINT "_admissions_counselling_v_version_instructions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_support_contacts" ADD CONSTRAINT "admissions_support_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_support_v_version_enquiry_phones" ADD CONSTRAINT "_admissions_support_v_version_enquiry_phones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_by_degree_criteria" ADD CONSTRAINT "admissions_by_degree_criteria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_by_degree"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_syllabus_semesters" ADD CONSTRAINT "examinations_syllabus_semesters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_syllabus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_syllabus_v_version_full_syllabuses" ADD CONSTRAINT "_examinations_syllabus_v_version_full_syllabuses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_syllabus_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_alumni_v_version_countries" ADD CONSTRAINT "_placements_alumni_v_version_countries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_alumni_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_faculty_profile_v_version_department_names" ADD CONSTRAINT "_site_faculty_profile_v_version_department_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_faculty_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_policies_conduct_points" ADD CONSTRAINT "admissions_policies_conduct_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_policies_v_version_conduct_points" ADD CONSTRAINT "_admissions_policies_v_version_conduct_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_minutes_v_version_documents" ADD CONSTRAINT "_iqac_minutes_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_minutes_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_disclosures_documents" ADD CONSTRAINT "about_disclosures_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_disclosures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."academics_quick_nav_links" ADD CONSTRAINT "academics_quick_nav_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."academics_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."academics_quick_nav_section_links" ADD CONSTRAINT "academics_quick_nav_section_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."academics_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_shared_v_version_menu" ADD CONSTRAINT "_placements_shared_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_shared_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_about_rdc_v_version_paragraphs" ADD CONSTRAINT "_research_about_rdc_v_version_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_about_rdc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_about_rdc_v_version_stats" ADD CONSTRAINT "_research_about_rdc_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_about_rdc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_committees_committees" ADD CONSTRAINT "research_committees_committees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_scholars_b4_columns" ADD CONSTRAINT "research_scholars_b4_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_scholars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_scholars_b4_rows" ADD CONSTRAINT "research_scholars_b4_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_scholars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_scholars_b6_items" ADD CONSTRAINT "research_scholars_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_scholars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_doctoral_faculty_b2_items" ADD CONSTRAINT "research_doctoral_faculty_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_doctoral_faculty"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_doctoral_faculty_b4_items" ADD CONSTRAINT "research_doctoral_faculty_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_doctoral_faculty"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_doctoral_faculty_b6_items" ADD CONSTRAINT "research_doctoral_faculty_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_doctoral_faculty"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_doctoral_faculty_b8_items" ADD CONSTRAINT "research_doctoral_faculty_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_doctoral_faculty"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_publications_v_version_b3_items" ADD CONSTRAINT "_research_publications_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_publications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_publications_v_version_b5_columns" ADD CONSTRAINT "_research_publications_v_version_b5_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_publications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_publications_v_version_b5_rows" ADD CONSTRAINT "_research_publications_v_version_b5_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_publications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_entrepreneurship_v_version_b5_items" ADD CONSTRAINT "_research_entrepreneurship_v_version_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_entrepreneurship_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_list_clubs" ADD CONSTRAINT "clubs_list_clubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_events_v_version_events" ADD CONSTRAINT "_clubs_events_v_version_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_apex_v_version_facts" ADD CONSTRAINT "_clubs_apex_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_apex_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_apex_v_version_domains" ADD CONSTRAINT "_clubs_apex_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_apex_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_apex_v_version_collection" ADD CONSTRAINT "_clubs_apex_v_version_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_apex_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_apex_v_version_memories" ADD CONSTRAINT "_clubs_apex_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_apex_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_ewb_facts" ADD CONSTRAINT "clubs_ewb_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_ewb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_ewb_domains" ADD CONSTRAINT "clubs_ewb_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_ewb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_ewb_collection" ADD CONSTRAINT "clubs_ewb_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_ewb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_ewb_memories" ADD CONSTRAINT "clubs_ewb_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_ewb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_scope_facts" ADD CONSTRAINT "clubs_scope_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_scope_domains" ADD CONSTRAINT "clubs_scope_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_scope_collection" ADD CONSTRAINT "clubs_scope_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_scope_memories" ADD CONSTRAINT "clubs_scope_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_scope_tool_stats" ADD CONSTRAINT "clubs_scope_tool_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_objectives" ADD CONSTRAINT "clubs_robotics_objectives_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_collaborations" ADD CONSTRAINT "clubs_robotics_collaborations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_achievements" ADD CONSTRAINT "clubs_robotics_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_pillars" ADD CONSTRAINT "clubs_robotics_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_projects" ADD CONSTRAINT "clubs_robotics_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_events" ADD CONSTRAINT "clubs_robotics_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_robotics_memories" ADD CONSTRAINT "clubs_robotics_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_robotics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_hero_words" ADD CONSTRAINT "student_life_sports_hero_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_stats" ADD CONSTRAINT "student_life_sports_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_motto_lines" ADD CONSTRAINT "student_life_sports_motto_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_legacy_paragraphs" ADD CONSTRAINT "student_life_sports_legacy_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_sports" ADD CONSTRAINT "student_life_sports_sports_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_more_photos" ADD CONSTRAINT "student_life_sports_more_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_quota_stats" ADD CONSTRAINT "student_life_sports_quota_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_quota_docs" ADD CONSTRAINT "student_life_sports_quota_docs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_trainers" ADD CONSTRAINT "student_life_sports_trainers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_accolades" ADD CONSTRAINT "student_life_sports_accolades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_sports_closing_buttons" ADD CONSTRAINT "student_life_sports_closing_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_profile_departments" ADD CONSTRAINT "departments_profile_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_objectives_v_version_peos" ADD CONSTRAINT "_departments_objectives_v_version_peos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_objectives_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_achievements_achievements" ADD CONSTRAINT "departments_achievements_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_achievements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_achievements_roll_of_honour" ADD CONSTRAINT "departments_achievements_roll_of_honour_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_achievements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_publications_publications" ADD CONSTRAINT "departments_publications_publications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_committees_v_version_committees" ADD CONSTRAINT "_departments_committees_v_version_committees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_committees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_curriculum_branches" ADD CONSTRAINT "departments_curriculum_branches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_curriculum"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_cse_ds_v_version_courses" ADD CONSTRAINT "_syllabus_cse_ds_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_cse_ds_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_cse_ds_v_version_older_courses" ADD CONSTRAINT "_syllabus_cse_ds_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_cse_ds_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_eee_courses" ADD CONSTRAINT "syllabus_eee_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_eee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_eee_older_courses" ADD CONSTRAINT "syllabus_eee_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_eee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_aeronautical_v_version_courses" ADD CONSTRAINT "_syllabus_aeronautical_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_aeronautical_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_aeronautical_v_version_older_courses" ADD CONSTRAINT "_syllabus_aeronautical_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_aeronautical_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_mlrit_story_v_version_letters" ADD CONSTRAINT "_admissions_mlrit_story_v_version_letters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_mlrit_story_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_chatbot_questions" ADD CONSTRAINT "site_chatbot_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_chatbot"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_chatbot_quick_links" ADD CONSTRAINT "site_chatbot_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_chatbot"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_chatbot_page_buttons" ADD CONSTRAINT "site_chatbot_page_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_chatbot"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_search_suggestions" ADD CONSTRAINT "site_search_suggestions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_search_quick_links" ADD CONSTRAINT "site_search_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_how_to_apply_v_version_b2_items" ADD CONSTRAINT "_admissions_how_to_apply_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_how_to_apply_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_how_to_apply_v_version_b3_items" ADD CONSTRAINT "_admissions_how_to_apply_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_how_to_apply_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_how_to_apply_v_version_b4_items" ADD CONSTRAINT "_admissions_how_to_apply_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_how_to_apply_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_how_to_apply_v_version_b5_items" ADD CONSTRAINT "_admissions_how_to_apply_v_version_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_how_to_apply_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b4_items" ADD CONSTRAINT "campus_sports_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b5_items" ADD CONSTRAINT "campus_sports_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b7_items" ADD CONSTRAINT "campus_sports_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b9_items" ADD CONSTRAINT "campus_sports_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b11_items" ADD CONSTRAINT "campus_sports_b11_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b13_items" ADD CONSTRAINT "campus_sports_b13_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_sports_b15_items" ADD CONSTRAINT "campus_sports_b15_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_sports"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_placements_featured_points_order_idx" ON "payload"."home_placements_featured_points" USING btree ("_order");
  CREATE INDEX "home_placements_featured_points_parent_id_idx" ON "payload"."home_placements_featured_points" USING btree ("_parent_id");
  CREATE INDEX "iqac_best_practices_practice_cards_order_idx" ON "payload"."iqac_best_practices_practice_cards" USING btree ("_order");
  CREATE INDEX "iqac_best_practices_practice_cards_parent_id_idx" ON "payload"."iqac_best_practices_practice_cards" USING btree ("_parent_id");
  CREATE INDEX "_iqac_overview_v_version_functions_order_idx" ON "payload"."_iqac_overview_v_version_functions" USING btree ("_order");
  CREATE INDEX "_iqac_overview_v_version_functions_parent_id_idx" ON "payload"."_iqac_overview_v_version_functions" USING btree ("_parent_id");
  CREATE INDEX "iqac_nba_facts_order_idx" ON "payload"."iqac_nba_facts" USING btree ("_order");
  CREATE INDEX "iqac_nba_facts_parent_id_idx" ON "payload"."iqac_nba_facts" USING btree ("_parent_id");
  CREATE INDEX "_examinations_certificates_v_version_certificate_list_order_idx" ON "payload"."_examinations_certificates_v_version_certificate_list" USING btree ("_order");
  CREATE INDEX "_examinations_certificates_v_version_certificate_list_parent_id_idx" ON "payload"."_examinations_certificates_v_version_certificate_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_coe_milestone_list_order_idx" ON "payload"."examinations_coe_milestone_list" USING btree ("_order");
  CREATE INDEX "examinations_coe_milestone_list_parent_id_idx" ON "payload"."examinations_coe_milestone_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_contact_v_version_contacts_order_idx" ON "payload"."_examinations_contact_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_examinations_contact_v_version_contacts_parent_id_idx" ON "payload"."_examinations_contact_v_version_contacts" USING btree ("_parent_id");
  CREATE INDEX "_about_overview_v_version_stats_order_idx" ON "payload"."_about_overview_v_version_stats" USING btree ("_order");
  CREATE INDEX "_about_overview_v_version_stats_parent_id_idx" ON "payload"."_about_overview_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_about_vision_mission_v_version_value_names_order_idx" ON "payload"."_about_vision_mission_v_version_value_names" USING btree ("_order");
  CREATE INDEX "_about_vision_mission_v_version_value_names_parent_id_idx" ON "payload"."_about_vision_mission_v_version_value_names" USING btree ("_parent_id");
  CREATE INDEX "admissions_b_category_info_cards_order_idx" ON "payload"."admissions_b_category_info_cards" USING btree ("_order");
  CREATE INDEX "admissions_b_category_info_cards_parent_id_idx" ON "payload"."admissions_b_category_info_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_fees_payment_modes_order_idx" ON "payload"."admissions_fees_payment_modes" USING btree ("_order");
  CREATE INDEX "admissions_fees_payment_modes_parent_id_idx" ON "payload"."admissions_fees_payment_modes" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_campus_stats_order_idx" ON "payload"."admissions_why_mlrit_campus_stats" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_campus_stats_parent_id_idx" ON "payload"."admissions_why_mlrit_campus_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_safety_cards_order_idx" ON "payload"."admissions_why_mlrit_safety_cards" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_safety_cards_parent_id_idx" ON "payload"."admissions_why_mlrit_safety_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_facilities_points_order_idx" ON "payload"."admissions_why_mlrit_facilities_points" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_facilities_points_parent_id_idx" ON "payload"."admissions_why_mlrit_facilities_points" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_closing_links_order_idx" ON "payload"."admissions_why_mlrit_closing_links" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_closing_links_parent_id_idx" ON "payload"."admissions_why_mlrit_closing_links" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_logos_order_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_logos" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_logos_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_logos" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_links_order_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_links" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_links_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_links" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_photos_order_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_photos" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_photos_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_photos" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_most_read_stories_order_idx" ON "payload"."chronicles_overview_most_read_stories" USING btree ("_order");
  CREATE INDEX "chronicles_overview_most_read_stories_parent_id_idx" ON "payload"."chronicles_overview_most_read_stories" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_newsletters_order_idx" ON "payload"."chronicles_overview_newsletters" USING btree ("_order");
  CREATE INDEX "chronicles_overview_newsletters_parent_id_idx" ON "payload"."chronicles_overview_newsletters" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_recent_stories_order_idx" ON "payload"."_chronicles_overview_v_version_recent_stories" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_recent_stories_parent_id_idx" ON "payload"."_chronicles_overview_v_version_recent_stories" USING btree ("_parent_id");
  CREATE INDEX "departments_pg_specialisations_order_idx" ON "payload"."departments_pg_specialisations" USING btree ("_order");
  CREATE INDEX "departments_pg_specialisations_parent_id_idx" ON "payload"."departments_pg_specialisations" USING btree ("_parent_id");
  CREATE INDEX "_examinations_downloads_v_version_form_list_order_idx" ON "payload"."_examinations_downloads_v_version_form_list" USING btree ("_order");
  CREATE INDEX "_examinations_downloads_v_version_form_list_parent_id_idx" ON "payload"."_examinations_downloads_v_version_form_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_notifications_notification_list_order_idx" ON "payload"."examinations_notifications_notification_list" USING btree ("_order");
  CREATE INDEX "examinations_notifications_notification_list_parent_id_idx" ON "payload"."examinations_notifications_notification_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_pyqs_v_version_pg_papers_order_idx" ON "payload"."_examinations_pyqs_v_version_pg_papers" USING btree ("_order");
  CREATE INDEX "_examinations_pyqs_v_version_pg_papers_parent_id_idx" ON "payload"."_examinations_pyqs_v_version_pg_papers" USING btree ("_parent_id");
  CREATE INDEX "examinations_student_verifications_use_cases_order_idx" ON "payload"."examinations_student_verifications_use_cases" USING btree ("_order");
  CREATE INDEX "examinations_student_verifications_use_cases_parent_id_idx" ON "payload"."examinations_student_verifications_use_cases" USING btree ("_parent_id");
  CREATE INDEX "_examinations_timetable_internal_v_version_timetables_order_idx" ON "payload"."_examinations_timetable_internal_v_version_timetables" USING btree ("_order");
  CREATE INDEX "_examinations_timetable_internal_v_version_timetables_parent_id_idx" ON "payload"."_examinations_timetable_internal_v_version_timetables" USING btree ("_parent_id");
  CREATE INDEX "placements_drives_photos_order_idx" ON "payload"."placements_drives_photos" USING btree ("_order");
  CREATE INDEX "placements_drives_photos_parent_id_idx" ON "payload"."placements_drives_photos" USING btree ("_parent_id");
  CREATE INDEX "_placements_global_certification_v_version_why_cards_order_idx" ON "payload"."_placements_global_certification_v_version_why_cards" USING btree ("_order");
  CREATE INDEX "_placements_global_certification_v_version_why_cards_parent_id_idx" ON "payload"."_placements_global_certification_v_version_why_cards" USING btree ("_parent_id");
  CREATE INDEX "placements_overview_reasons_order_idx" ON "payload"."placements_overview_reasons" USING btree ("_order");
  CREATE INDEX "placements_overview_reasons_parent_id_idx" ON "payload"."placements_overview_reasons" USING btree ("_parent_id");
  CREATE INDEX "_research_support_v_version_contacts_order_idx" ON "payload"."_research_support_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_research_support_v_version_contacts_parent_id_idx" ON "payload"."_research_support_v_version_contacts" USING btree ("_parent_id");
  CREATE INDEX "admissions_overview_stats_order_idx" ON "payload"."admissions_overview_stats" USING btree ("_order");
  CREATE INDEX "admissions_overview_stats_parent_id_idx" ON "payload"."admissions_overview_stats" USING btree ("_parent_id");
  CREATE INDEX "_admissions_overview_v_version_stats_order_idx" ON "payload"."_admissions_overview_v_version_stats" USING btree ("_order");
  CREATE INDEX "_admissions_overview_v_version_stats_parent_id_idx" ON "payload"."_admissions_overview_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_steps_order_idx" ON "payload"."admissions_counselling_steps" USING btree ("_order");
  CREATE INDEX "admissions_counselling_steps_parent_id_idx" ON "payload"."admissions_counselling_steps" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_b_category_steps_order_idx" ON "payload"."admissions_counselling_b_category_steps" USING btree ("_order");
  CREATE INDEX "admissions_counselling_b_category_steps_parent_id_idx" ON "payload"."admissions_counselling_b_category_steps" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_instructions_order_idx" ON "payload"."_admissions_counselling_v_version_instructions" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_instructions_parent_id_idx" ON "payload"."_admissions_counselling_v_version_instructions" USING btree ("_parent_id");
  CREATE INDEX "admissions_support_contacts_order_idx" ON "payload"."admissions_support_contacts" USING btree ("_order");
  CREATE INDEX "admissions_support_contacts_parent_id_idx" ON "payload"."admissions_support_contacts" USING btree ("_parent_id");
  CREATE INDEX "_admissions_support_v_version_enquiry_phones_order_idx" ON "payload"."_admissions_support_v_version_enquiry_phones" USING btree ("_order");
  CREATE INDEX "_admissions_support_v_version_enquiry_phones_parent_id_idx" ON "payload"."_admissions_support_v_version_enquiry_phones" USING btree ("_parent_id");
  CREATE INDEX "admissions_by_degree_criteria_order_idx" ON "payload"."admissions_by_degree_criteria" USING btree ("_order");
  CREATE INDEX "admissions_by_degree_criteria_parent_id_idx" ON "payload"."admissions_by_degree_criteria" USING btree ("_parent_id");
  CREATE INDEX "examinations_syllabus_semesters_order_idx" ON "payload"."examinations_syllabus_semesters" USING btree ("_order");
  CREATE INDEX "examinations_syllabus_semesters_parent_id_idx" ON "payload"."examinations_syllabus_semesters" USING btree ("_parent_id");
  CREATE INDEX "_examinations_syllabus_v_version_full_syllabuses_order_idx" ON "payload"."_examinations_syllabus_v_version_full_syllabuses" USING btree ("_order");
  CREATE INDEX "_examinations_syllabus_v_version_full_syllabuses_parent_id_idx" ON "payload"."_examinations_syllabus_v_version_full_syllabuses" USING btree ("_parent_id");
  CREATE INDEX "_placements_alumni_v_version_countries_order_idx" ON "payload"."_placements_alumni_v_version_countries" USING btree ("_order");
  CREATE INDEX "_placements_alumni_v_version_countries_parent_id_idx" ON "payload"."_placements_alumni_v_version_countries" USING btree ("_parent_id");
  CREATE INDEX "_site_faculty_profile_v_version_department_names_order_idx" ON "payload"."_site_faculty_profile_v_version_department_names" USING btree ("_order");
  CREATE INDEX "_site_faculty_profile_v_version_department_names_parent_id_idx" ON "payload"."_site_faculty_profile_v_version_department_names" USING btree ("_parent_id");
  CREATE INDEX "admissions_policies_conduct_points_order_idx" ON "payload"."admissions_policies_conduct_points" USING btree ("_order");
  CREATE INDEX "admissions_policies_conduct_points_parent_id_idx" ON "payload"."admissions_policies_conduct_points" USING btree ("_parent_id");
  CREATE INDEX "_admissions_policies_v_version_conduct_points_order_idx" ON "payload"."_admissions_policies_v_version_conduct_points" USING btree ("_order");
  CREATE INDEX "_admissions_policies_v_version_conduct_points_parent_id_idx" ON "payload"."_admissions_policies_v_version_conduct_points" USING btree ("_parent_id");
  CREATE INDEX "_iqac_minutes_v_version_documents_order_idx" ON "payload"."_iqac_minutes_v_version_documents" USING btree ("_order");
  CREATE INDEX "_iqac_minutes_v_version_documents_parent_id_idx" ON "payload"."_iqac_minutes_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_iqac_minutes_v_version_version__status_idx" ON "payload"."_iqac_minutes_v" USING btree ("version__status");
  CREATE INDEX "_iqac_minutes_v_created_at_idx" ON "payload"."_iqac_minutes_v" USING btree ("created_at");
  CREATE INDEX "_iqac_minutes_v_updated_at_idx" ON "payload"."_iqac_minutes_v" USING btree ("updated_at");
  CREATE INDEX "_iqac_minutes_v_latest_idx" ON "payload"."_iqac_minutes_v" USING btree ("latest");
  CREATE INDEX "about_disclosures_documents_order_idx" ON "payload"."about_disclosures_documents" USING btree ("_order");
  CREATE INDEX "about_disclosures_documents_parent_id_idx" ON "payload"."about_disclosures_documents" USING btree ("_parent_id");
  CREATE INDEX "about_disclosures__status_idx" ON "payload"."about_disclosures" USING btree ("_status");
  CREATE INDEX "academics_quick_nav_links_order_idx" ON "payload"."academics_quick_nav_links" USING btree ("_order");
  CREATE INDEX "academics_quick_nav_links_parent_id_idx" ON "payload"."academics_quick_nav_links" USING btree ("_parent_id");
  CREATE INDEX "academics_quick_nav_section_links_order_idx" ON "payload"."academics_quick_nav_section_links" USING btree ("_order");
  CREATE INDEX "academics_quick_nav_section_links_parent_id_idx" ON "payload"."academics_quick_nav_section_links" USING btree ("_parent_id");
  CREATE INDEX "academics_quick_nav__status_idx" ON "payload"."academics_quick_nav" USING btree ("_status");
  CREATE INDEX "_placements_shared_v_version_menu_order_idx" ON "payload"."_placements_shared_v_version_menu" USING btree ("_order");
  CREATE INDEX "_placements_shared_v_version_menu_parent_id_idx" ON "payload"."_placements_shared_v_version_menu" USING btree ("_parent_id");
  CREATE INDEX "_placements_shared_v_version_version__status_idx" ON "payload"."_placements_shared_v" USING btree ("version__status");
  CREATE INDEX "_placements_shared_v_created_at_idx" ON "payload"."_placements_shared_v" USING btree ("created_at");
  CREATE INDEX "_placements_shared_v_updated_at_idx" ON "payload"."_placements_shared_v" USING btree ("updated_at");
  CREATE INDEX "_placements_shared_v_latest_idx" ON "payload"."_placements_shared_v" USING btree ("latest");
  CREATE INDEX "_research_about_rdc_v_version_paragraphs_order_idx" ON "payload"."_research_about_rdc_v_version_paragraphs" USING btree ("_order");
  CREATE INDEX "_research_about_rdc_v_version_paragraphs_parent_id_idx" ON "payload"."_research_about_rdc_v_version_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_research_about_rdc_v_version_stats_order_idx" ON "payload"."_research_about_rdc_v_version_stats" USING btree ("_order");
  CREATE INDEX "_research_about_rdc_v_version_stats_parent_id_idx" ON "payload"."_research_about_rdc_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_research_about_rdc_v_version_version__status_idx" ON "payload"."_research_about_rdc_v" USING btree ("version__status");
  CREATE INDEX "_research_about_rdc_v_created_at_idx" ON "payload"."_research_about_rdc_v" USING btree ("created_at");
  CREATE INDEX "_research_about_rdc_v_updated_at_idx" ON "payload"."_research_about_rdc_v" USING btree ("updated_at");
  CREATE INDEX "_research_about_rdc_v_latest_idx" ON "payload"."_research_about_rdc_v" USING btree ("latest");
  CREATE INDEX "research_committees_committees_order_idx" ON "payload"."research_committees_committees" USING btree ("_order");
  CREATE INDEX "research_committees_committees_parent_id_idx" ON "payload"."research_committees_committees" USING btree ("_parent_id");
  CREATE INDEX "research_committees__status_idx" ON "payload"."research_committees" USING btree ("_status");
  CREATE INDEX "research_scholars_b4_columns_order_idx" ON "payload"."research_scholars_b4_columns" USING btree ("_order");
  CREATE INDEX "research_scholars_b4_columns_parent_id_idx" ON "payload"."research_scholars_b4_columns" USING btree ("_parent_id");
  CREATE INDEX "research_scholars_b4_rows_order_idx" ON "payload"."research_scholars_b4_rows" USING btree ("_order");
  CREATE INDEX "research_scholars_b4_rows_parent_id_idx" ON "payload"."research_scholars_b4_rows" USING btree ("_parent_id");
  CREATE INDEX "research_scholars_b6_items_order_idx" ON "payload"."research_scholars_b6_items" USING btree ("_order");
  CREATE INDEX "research_scholars_b6_items_parent_id_idx" ON "payload"."research_scholars_b6_items" USING btree ("_parent_id");
  CREATE INDEX "research_scholars__status_idx" ON "payload"."research_scholars" USING btree ("_status");
  CREATE INDEX "research_doctoral_faculty_b2_items_order_idx" ON "payload"."research_doctoral_faculty_b2_items" USING btree ("_order");
  CREATE INDEX "research_doctoral_faculty_b2_items_parent_id_idx" ON "payload"."research_doctoral_faculty_b2_items" USING btree ("_parent_id");
  CREATE INDEX "research_doctoral_faculty_b4_items_order_idx" ON "payload"."research_doctoral_faculty_b4_items" USING btree ("_order");
  CREATE INDEX "research_doctoral_faculty_b4_items_parent_id_idx" ON "payload"."research_doctoral_faculty_b4_items" USING btree ("_parent_id");
  CREATE INDEX "research_doctoral_faculty_b6_items_order_idx" ON "payload"."research_doctoral_faculty_b6_items" USING btree ("_order");
  CREATE INDEX "research_doctoral_faculty_b6_items_parent_id_idx" ON "payload"."research_doctoral_faculty_b6_items" USING btree ("_parent_id");
  CREATE INDEX "research_doctoral_faculty_b8_items_order_idx" ON "payload"."research_doctoral_faculty_b8_items" USING btree ("_order");
  CREATE INDEX "research_doctoral_faculty_b8_items_parent_id_idx" ON "payload"."research_doctoral_faculty_b8_items" USING btree ("_parent_id");
  CREATE INDEX "research_doctoral_faculty__status_idx" ON "payload"."research_doctoral_faculty" USING btree ("_status");
  CREATE INDEX "_research_publications_v_version_b3_items_order_idx" ON "payload"."_research_publications_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_research_publications_v_version_b3_items_parent_id_idx" ON "payload"."_research_publications_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_research_publications_v_version_b5_columns_order_idx" ON "payload"."_research_publications_v_version_b5_columns" USING btree ("_order");
  CREATE INDEX "_research_publications_v_version_b5_columns_parent_id_idx" ON "payload"."_research_publications_v_version_b5_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_publications_v_version_b5_rows_order_idx" ON "payload"."_research_publications_v_version_b5_rows" USING btree ("_order");
  CREATE INDEX "_research_publications_v_version_b5_rows_parent_id_idx" ON "payload"."_research_publications_v_version_b5_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_publications_v_version_version__status_idx" ON "payload"."_research_publications_v" USING btree ("version__status");
  CREATE INDEX "_research_publications_v_created_at_idx" ON "payload"."_research_publications_v" USING btree ("created_at");
  CREATE INDEX "_research_publications_v_updated_at_idx" ON "payload"."_research_publications_v" USING btree ("updated_at");
  CREATE INDEX "_research_publications_v_latest_idx" ON "payload"."_research_publications_v" USING btree ("latest");
  CREATE INDEX "_research_entrepreneurship_v_version_b5_items_order_idx" ON "payload"."_research_entrepreneurship_v_version_b5_items" USING btree ("_order");
  CREATE INDEX "_research_entrepreneurship_v_version_b5_items_parent_id_idx" ON "payload"."_research_entrepreneurship_v_version_b5_items" USING btree ("_parent_id");
  CREATE INDEX "_research_entrepreneurship_v_version_version__status_idx" ON "payload"."_research_entrepreneurship_v" USING btree ("version__status");
  CREATE INDEX "_research_entrepreneurship_v_created_at_idx" ON "payload"."_research_entrepreneurship_v" USING btree ("created_at");
  CREATE INDEX "_research_entrepreneurship_v_updated_at_idx" ON "payload"."_research_entrepreneurship_v" USING btree ("updated_at");
  CREATE INDEX "_research_entrepreneurship_v_latest_idx" ON "payload"."_research_entrepreneurship_v" USING btree ("latest");
  CREATE INDEX "clubs_list_clubs_order_idx" ON "payload"."clubs_list_clubs" USING btree ("_order");
  CREATE INDEX "clubs_list_clubs_parent_id_idx" ON "payload"."clubs_list_clubs" USING btree ("_parent_id");
  CREATE INDEX "clubs_list__status_idx" ON "payload"."clubs_list" USING btree ("_status");
  CREATE INDEX "_clubs_events_v_version_events_order_idx" ON "payload"."_clubs_events_v_version_events" USING btree ("_order");
  CREATE INDEX "_clubs_events_v_version_events_parent_id_idx" ON "payload"."_clubs_events_v_version_events" USING btree ("_parent_id");
  CREATE INDEX "_clubs_events_v_version_version__status_idx" ON "payload"."_clubs_events_v" USING btree ("version__status");
  CREATE INDEX "_clubs_events_v_created_at_idx" ON "payload"."_clubs_events_v" USING btree ("created_at");
  CREATE INDEX "_clubs_events_v_updated_at_idx" ON "payload"."_clubs_events_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_events_v_latest_idx" ON "payload"."_clubs_events_v" USING btree ("latest");
  CREATE INDEX "_clubs_apex_v_version_facts_order_idx" ON "payload"."_clubs_apex_v_version_facts" USING btree ("_order");
  CREATE INDEX "_clubs_apex_v_version_facts_parent_id_idx" ON "payload"."_clubs_apex_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_apex_v_version_domains_order_idx" ON "payload"."_clubs_apex_v_version_domains" USING btree ("_order");
  CREATE INDEX "_clubs_apex_v_version_domains_parent_id_idx" ON "payload"."_clubs_apex_v_version_domains" USING btree ("_parent_id");
  CREATE INDEX "_clubs_apex_v_version_collection_order_idx" ON "payload"."_clubs_apex_v_version_collection" USING btree ("_order");
  CREATE INDEX "_clubs_apex_v_version_collection_parent_id_idx" ON "payload"."_clubs_apex_v_version_collection" USING btree ("_parent_id");
  CREATE INDEX "_clubs_apex_v_version_memories_order_idx" ON "payload"."_clubs_apex_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_apex_v_version_memories_parent_id_idx" ON "payload"."_clubs_apex_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_apex_v_version_version__status_idx" ON "payload"."_clubs_apex_v" USING btree ("version__status");
  CREATE INDEX "_clubs_apex_v_created_at_idx" ON "payload"."_clubs_apex_v" USING btree ("created_at");
  CREATE INDEX "_clubs_apex_v_updated_at_idx" ON "payload"."_clubs_apex_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_apex_v_latest_idx" ON "payload"."_clubs_apex_v" USING btree ("latest");
  CREATE INDEX "clubs_ewb_facts_order_idx" ON "payload"."clubs_ewb_facts" USING btree ("_order");
  CREATE INDEX "clubs_ewb_facts_parent_id_idx" ON "payload"."clubs_ewb_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_ewb_domains_order_idx" ON "payload"."clubs_ewb_domains" USING btree ("_order");
  CREATE INDEX "clubs_ewb_domains_parent_id_idx" ON "payload"."clubs_ewb_domains" USING btree ("_parent_id");
  CREATE INDEX "clubs_ewb_collection_order_idx" ON "payload"."clubs_ewb_collection" USING btree ("_order");
  CREATE INDEX "clubs_ewb_collection_parent_id_idx" ON "payload"."clubs_ewb_collection" USING btree ("_parent_id");
  CREATE INDEX "clubs_ewb_memories_order_idx" ON "payload"."clubs_ewb_memories" USING btree ("_order");
  CREATE INDEX "clubs_ewb_memories_parent_id_idx" ON "payload"."clubs_ewb_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_ewb__status_idx" ON "payload"."clubs_ewb" USING btree ("_status");
  CREATE INDEX "clubs_scope_facts_order_idx" ON "payload"."clubs_scope_facts" USING btree ("_order");
  CREATE INDEX "clubs_scope_facts_parent_id_idx" ON "payload"."clubs_scope_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_scope_domains_order_idx" ON "payload"."clubs_scope_domains" USING btree ("_order");
  CREATE INDEX "clubs_scope_domains_parent_id_idx" ON "payload"."clubs_scope_domains" USING btree ("_parent_id");
  CREATE INDEX "clubs_scope_collection_order_idx" ON "payload"."clubs_scope_collection" USING btree ("_order");
  CREATE INDEX "clubs_scope_collection_parent_id_idx" ON "payload"."clubs_scope_collection" USING btree ("_parent_id");
  CREATE INDEX "clubs_scope_memories_order_idx" ON "payload"."clubs_scope_memories" USING btree ("_order");
  CREATE INDEX "clubs_scope_memories_parent_id_idx" ON "payload"."clubs_scope_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_scope_tool_stats_order_idx" ON "payload"."clubs_scope_tool_stats" USING btree ("_order");
  CREATE INDEX "clubs_scope_tool_stats_parent_id_idx" ON "payload"."clubs_scope_tool_stats" USING btree ("_parent_id");
  CREATE INDEX "clubs_scope__status_idx" ON "payload"."clubs_scope" USING btree ("_status");
  CREATE INDEX "clubs_robotics_objectives_order_idx" ON "payload"."clubs_robotics_objectives" USING btree ("_order");
  CREATE INDEX "clubs_robotics_objectives_parent_id_idx" ON "payload"."clubs_robotics_objectives" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_collaborations_order_idx" ON "payload"."clubs_robotics_collaborations" USING btree ("_order");
  CREATE INDEX "clubs_robotics_collaborations_parent_id_idx" ON "payload"."clubs_robotics_collaborations" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_achievements_order_idx" ON "payload"."clubs_robotics_achievements" USING btree ("_order");
  CREATE INDEX "clubs_robotics_achievements_parent_id_idx" ON "payload"."clubs_robotics_achievements" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_pillars_order_idx" ON "payload"."clubs_robotics_pillars" USING btree ("_order");
  CREATE INDEX "clubs_robotics_pillars_parent_id_idx" ON "payload"."clubs_robotics_pillars" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_projects_order_idx" ON "payload"."clubs_robotics_projects" USING btree ("_order");
  CREATE INDEX "clubs_robotics_projects_parent_id_idx" ON "payload"."clubs_robotics_projects" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_events_order_idx" ON "payload"."clubs_robotics_events" USING btree ("_order");
  CREATE INDEX "clubs_robotics_events_parent_id_idx" ON "payload"."clubs_robotics_events" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics_memories_order_idx" ON "payload"."clubs_robotics_memories" USING btree ("_order");
  CREATE INDEX "clubs_robotics_memories_parent_id_idx" ON "payload"."clubs_robotics_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_robotics__status_idx" ON "payload"."clubs_robotics" USING btree ("_status");
  CREATE INDEX "student_life_sports_hero_words_order_idx" ON "payload"."student_life_sports_hero_words" USING btree ("_order");
  CREATE INDEX "student_life_sports_hero_words_parent_id_idx" ON "payload"."student_life_sports_hero_words" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_stats_order_idx" ON "payload"."student_life_sports_stats" USING btree ("_order");
  CREATE INDEX "student_life_sports_stats_parent_id_idx" ON "payload"."student_life_sports_stats" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_motto_lines_order_idx" ON "payload"."student_life_sports_motto_lines" USING btree ("_order");
  CREATE INDEX "student_life_sports_motto_lines_parent_id_idx" ON "payload"."student_life_sports_motto_lines" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_legacy_paragraphs_order_idx" ON "payload"."student_life_sports_legacy_paragraphs" USING btree ("_order");
  CREATE INDEX "student_life_sports_legacy_paragraphs_parent_id_idx" ON "payload"."student_life_sports_legacy_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_sports_order_idx" ON "payload"."student_life_sports_sports" USING btree ("_order");
  CREATE INDEX "student_life_sports_sports_parent_id_idx" ON "payload"."student_life_sports_sports" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_more_photos_order_idx" ON "payload"."student_life_sports_more_photos" USING btree ("_order");
  CREATE INDEX "student_life_sports_more_photos_parent_id_idx" ON "payload"."student_life_sports_more_photos" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_quota_stats_order_idx" ON "payload"."student_life_sports_quota_stats" USING btree ("_order");
  CREATE INDEX "student_life_sports_quota_stats_parent_id_idx" ON "payload"."student_life_sports_quota_stats" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_quota_docs_order_idx" ON "payload"."student_life_sports_quota_docs" USING btree ("_order");
  CREATE INDEX "student_life_sports_quota_docs_parent_id_idx" ON "payload"."student_life_sports_quota_docs" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_trainers_order_idx" ON "payload"."student_life_sports_trainers" USING btree ("_order");
  CREATE INDEX "student_life_sports_trainers_parent_id_idx" ON "payload"."student_life_sports_trainers" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_accolades_order_idx" ON "payload"."student_life_sports_accolades" USING btree ("_order");
  CREATE INDEX "student_life_sports_accolades_parent_id_idx" ON "payload"."student_life_sports_accolades" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports_closing_buttons_order_idx" ON "payload"."student_life_sports_closing_buttons" USING btree ("_order");
  CREATE INDEX "student_life_sports_closing_buttons_parent_id_idx" ON "payload"."student_life_sports_closing_buttons" USING btree ("_parent_id");
  CREATE INDEX "student_life_sports__status_idx" ON "payload"."student_life_sports" USING btree ("_status");
  CREATE INDEX "departments_profile_departments_order_idx" ON "payload"."departments_profile_departments" USING btree ("_order");
  CREATE INDEX "departments_profile_departments_parent_id_idx" ON "payload"."departments_profile_departments" USING btree ("_parent_id");
  CREATE INDEX "departments_profile__status_idx" ON "payload"."departments_profile" USING btree ("_status");
  CREATE INDEX "_departments_objectives_v_version_peos_order_idx" ON "payload"."_departments_objectives_v_version_peos" USING btree ("_order");
  CREATE INDEX "_departments_objectives_v_version_peos_parent_id_idx" ON "payload"."_departments_objectives_v_version_peos" USING btree ("_parent_id");
  CREATE INDEX "_departments_objectives_v_version_version__status_idx" ON "payload"."_departments_objectives_v" USING btree ("version__status");
  CREATE INDEX "_departments_objectives_v_created_at_idx" ON "payload"."_departments_objectives_v" USING btree ("created_at");
  CREATE INDEX "_departments_objectives_v_updated_at_idx" ON "payload"."_departments_objectives_v" USING btree ("updated_at");
  CREATE INDEX "_departments_objectives_v_latest_idx" ON "payload"."_departments_objectives_v" USING btree ("latest");
  CREATE INDEX "departments_achievements_achievements_order_idx" ON "payload"."departments_achievements_achievements" USING btree ("_order");
  CREATE INDEX "departments_achievements_achievements_parent_id_idx" ON "payload"."departments_achievements_achievements" USING btree ("_parent_id");
  CREATE INDEX "departments_achievements_roll_of_honour_order_idx" ON "payload"."departments_achievements_roll_of_honour" USING btree ("_order");
  CREATE INDEX "departments_achievements_roll_of_honour_parent_id_idx" ON "payload"."departments_achievements_roll_of_honour" USING btree ("_parent_id");
  CREATE INDEX "departments_achievements__status_idx" ON "payload"."departments_achievements" USING btree ("_status");
  CREATE INDEX "departments_publications_publications_order_idx" ON "payload"."departments_publications_publications" USING btree ("_order");
  CREATE INDEX "departments_publications_publications_parent_id_idx" ON "payload"."departments_publications_publications" USING btree ("_parent_id");
  CREATE INDEX "departments_publications__status_idx" ON "payload"."departments_publications" USING btree ("_status");
  CREATE INDEX "_departments_committees_v_version_committees_order_idx" ON "payload"."_departments_committees_v_version_committees" USING btree ("_order");
  CREATE INDEX "_departments_committees_v_version_committees_parent_id_idx" ON "payload"."_departments_committees_v_version_committees" USING btree ("_parent_id");
  CREATE INDEX "_departments_committees_v_version_version__status_idx" ON "payload"."_departments_committees_v" USING btree ("version__status");
  CREATE INDEX "_departments_committees_v_created_at_idx" ON "payload"."_departments_committees_v" USING btree ("created_at");
  CREATE INDEX "_departments_committees_v_updated_at_idx" ON "payload"."_departments_committees_v" USING btree ("updated_at");
  CREATE INDEX "_departments_committees_v_latest_idx" ON "payload"."_departments_committees_v" USING btree ("latest");
  CREATE INDEX "departments_curriculum_branches_order_idx" ON "payload"."departments_curriculum_branches" USING btree ("_order");
  CREATE INDEX "departments_curriculum_branches_parent_id_idx" ON "payload"."departments_curriculum_branches" USING btree ("_parent_id");
  CREATE INDEX "departments_curriculum__status_idx" ON "payload"."departments_curriculum" USING btree ("_status");
  CREATE INDEX "_syllabus_cse_ds_v_version_courses_order_idx" ON "payload"."_syllabus_cse_ds_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_cse_ds_v_version_courses_parent_id_idx" ON "payload"."_syllabus_cse_ds_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_cse_ds_v_version_older_courses_order_idx" ON "payload"."_syllabus_cse_ds_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_cse_ds_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_cse_ds_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_cse_ds_v_version_version__status_idx" ON "payload"."_syllabus_cse_ds_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_cse_ds_v_created_at_idx" ON "payload"."_syllabus_cse_ds_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_cse_ds_v_updated_at_idx" ON "payload"."_syllabus_cse_ds_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_cse_ds_v_latest_idx" ON "payload"."_syllabus_cse_ds_v" USING btree ("latest");
  CREATE INDEX "syllabus_eee_courses_order_idx" ON "payload"."syllabus_eee_courses" USING btree ("_order");
  CREATE INDEX "syllabus_eee_courses_parent_id_idx" ON "payload"."syllabus_eee_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_eee_older_courses_order_idx" ON "payload"."syllabus_eee_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_eee_older_courses_parent_id_idx" ON "payload"."syllabus_eee_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_eee__status_idx" ON "payload"."syllabus_eee" USING btree ("_status");
  CREATE INDEX "_syllabus_aeronautical_v_version_courses_order_idx" ON "payload"."_syllabus_aeronautical_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_aeronautical_v_version_courses_parent_id_idx" ON "payload"."_syllabus_aeronautical_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_aeronautical_v_version_older_courses_order_idx" ON "payload"."_syllabus_aeronautical_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_aeronautical_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_aeronautical_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_aeronautical_v_version_version__status_idx" ON "payload"."_syllabus_aeronautical_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_aeronautical_v_created_at_idx" ON "payload"."_syllabus_aeronautical_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_aeronautical_v_updated_at_idx" ON "payload"."_syllabus_aeronautical_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_aeronautical_v_latest_idx" ON "payload"."_syllabus_aeronautical_v" USING btree ("latest");
  CREATE INDEX "_admissions_mlrit_story_v_version_letters_order_idx" ON "payload"."_admissions_mlrit_story_v_version_letters" USING btree ("_order");
  CREATE INDEX "_admissions_mlrit_story_v_version_letters_parent_id_idx" ON "payload"."_admissions_mlrit_story_v_version_letters" USING btree ("_parent_id");
  CREATE INDEX "_admissions_mlrit_story_v_version_version__status_idx" ON "payload"."_admissions_mlrit_story_v" USING btree ("version__status");
  CREATE INDEX "_admissions_mlrit_story_v_created_at_idx" ON "payload"."_admissions_mlrit_story_v" USING btree ("created_at");
  CREATE INDEX "_admissions_mlrit_story_v_updated_at_idx" ON "payload"."_admissions_mlrit_story_v" USING btree ("updated_at");
  CREATE INDEX "_admissions_mlrit_story_v_latest_idx" ON "payload"."_admissions_mlrit_story_v" USING btree ("latest");
  CREATE INDEX "site_chatbot_questions_order_idx" ON "payload"."site_chatbot_questions" USING btree ("_order");
  CREATE INDEX "site_chatbot_questions_parent_id_idx" ON "payload"."site_chatbot_questions" USING btree ("_parent_id");
  CREATE INDEX "site_chatbot_quick_links_order_idx" ON "payload"."site_chatbot_quick_links" USING btree ("_order");
  CREATE INDEX "site_chatbot_quick_links_parent_id_idx" ON "payload"."site_chatbot_quick_links" USING btree ("_parent_id");
  CREATE INDEX "site_chatbot_page_buttons_order_idx" ON "payload"."site_chatbot_page_buttons" USING btree ("_order");
  CREATE INDEX "site_chatbot_page_buttons_parent_id_idx" ON "payload"."site_chatbot_page_buttons" USING btree ("_parent_id");
  CREATE INDEX "site_chatbot__status_idx" ON "payload"."site_chatbot" USING btree ("_status");
  CREATE INDEX "site_search_suggestions_order_idx" ON "payload"."site_search_suggestions" USING btree ("_order");
  CREATE INDEX "site_search_suggestions_parent_id_idx" ON "payload"."site_search_suggestions" USING btree ("_parent_id");
  CREATE INDEX "site_search_quick_links_order_idx" ON "payload"."site_search_quick_links" USING btree ("_order");
  CREATE INDEX "site_search_quick_links_parent_id_idx" ON "payload"."site_search_quick_links" USING btree ("_parent_id");
  CREATE INDEX "site_search__status_idx" ON "payload"."site_search" USING btree ("_status");
  CREATE INDEX "site_not_found__status_idx" ON "payload"."site_not_found" USING btree ("_status");
  CREATE INDEX "_about_messages_dean_v_version_version__status_idx" ON "payload"."_about_messages_dean_v" USING btree ("version__status");
  CREATE INDEX "_about_messages_dean_v_created_at_idx" ON "payload"."_about_messages_dean_v" USING btree ("created_at");
  CREATE INDEX "_about_messages_dean_v_updated_at_idx" ON "payload"."_about_messages_dean_v" USING btree ("updated_at");
  CREATE INDEX "_about_messages_dean_v_latest_idx" ON "payload"."_about_messages_dean_v" USING btree ("latest");
  CREATE INDEX "_admissions_how_to_apply_v_version_b2_items_order_idx" ON "payload"."_admissions_how_to_apply_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_admissions_how_to_apply_v_version_b2_items_parent_id_idx" ON "payload"."_admissions_how_to_apply_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_how_to_apply_v_version_b3_items_order_idx" ON "payload"."_admissions_how_to_apply_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_admissions_how_to_apply_v_version_b3_items_parent_id_idx" ON "payload"."_admissions_how_to_apply_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_how_to_apply_v_version_b4_items_order_idx" ON "payload"."_admissions_how_to_apply_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_admissions_how_to_apply_v_version_b4_items_parent_id_idx" ON "payload"."_admissions_how_to_apply_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_how_to_apply_v_version_b5_items_order_idx" ON "payload"."_admissions_how_to_apply_v_version_b5_items" USING btree ("_order");
  CREATE INDEX "_admissions_how_to_apply_v_version_b5_items_parent_id_idx" ON "payload"."_admissions_how_to_apply_v_version_b5_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_how_to_apply_v_version_version__status_idx" ON "payload"."_admissions_how_to_apply_v" USING btree ("version__status");
  CREATE INDEX "_admissions_how_to_apply_v_created_at_idx" ON "payload"."_admissions_how_to_apply_v" USING btree ("created_at");
  CREATE INDEX "_admissions_how_to_apply_v_updated_at_idx" ON "payload"."_admissions_how_to_apply_v" USING btree ("updated_at");
  CREATE INDEX "_admissions_how_to_apply_v_latest_idx" ON "payload"."_admissions_how_to_apply_v" USING btree ("latest");
  CREATE INDEX "campus_sports_b4_items_order_idx" ON "payload"."campus_sports_b4_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b4_items_parent_id_idx" ON "payload"."campus_sports_b4_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b5_items_order_idx" ON "payload"."campus_sports_b5_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b5_items_parent_id_idx" ON "payload"."campus_sports_b5_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b7_items_order_idx" ON "payload"."campus_sports_b7_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b7_items_parent_id_idx" ON "payload"."campus_sports_b7_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b9_items_order_idx" ON "payload"."campus_sports_b9_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b9_items_parent_id_idx" ON "payload"."campus_sports_b9_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b11_items_order_idx" ON "payload"."campus_sports_b11_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b11_items_parent_id_idx" ON "payload"."campus_sports_b11_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b13_items_order_idx" ON "payload"."campus_sports_b13_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b13_items_parent_id_idx" ON "payload"."campus_sports_b13_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports_b15_items_order_idx" ON "payload"."campus_sports_b15_items" USING btree ("_order");
  CREATE INDEX "campus_sports_b15_items_parent_id_idx" ON "payload"."campus_sports_b15_items" USING btree ("_parent_id");
  CREATE INDEX "campus_sports__status_idx" ON "payload"."campus_sports" USING btree ("_status");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."home_placements_featured_points" CASCADE;
  DROP TABLE "payload"."iqac_best_practices_practice_cards" CASCADE;
  DROP TABLE "payload"."_iqac_overview_v_version_functions" CASCADE;
  DROP TABLE "payload"."iqac_nba_facts" CASCADE;
  DROP TABLE "payload"."_examinations_certificates_v_version_certificate_list" CASCADE;
  DROP TABLE "payload"."examinations_coe_milestone_list" CASCADE;
  DROP TABLE "payload"."_examinations_contact_v_version_contacts" CASCADE;
  DROP TABLE "payload"."_about_overview_v_version_stats" CASCADE;
  DROP TABLE "payload"."_about_vision_mission_v_version_value_names" CASCADE;
  DROP TABLE "payload"."admissions_b_category_info_cards" CASCADE;
  DROP TABLE "payload"."admissions_fees_payment_modes" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_campus_stats" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_safety_cards" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_facilities_points" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_closing_links" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_placements_logos" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_innovation_links" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_clubs_photos" CASCADE;
  DROP TABLE "payload"."chronicles_overview_most_read_stories" CASCADE;
  DROP TABLE "payload"."chronicles_overview_newsletters" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_recent_stories" CASCADE;
  DROP TABLE "payload"."departments_pg_specialisations" CASCADE;
  DROP TABLE "payload"."_examinations_downloads_v_version_form_list" CASCADE;
  DROP TABLE "payload"."examinations_notifications_notification_list" CASCADE;
  DROP TABLE "payload"."_examinations_pyqs_v_version_pg_papers" CASCADE;
  DROP TABLE "payload"."examinations_student_verifications_use_cases" CASCADE;
  DROP TABLE "payload"."_examinations_timetable_internal_v_version_timetables" CASCADE;
  DROP TABLE "payload"."placements_drives_photos" CASCADE;
  DROP TABLE "payload"."_placements_global_certification_v_version_why_cards" CASCADE;
  DROP TABLE "payload"."placements_overview_reasons" CASCADE;
  DROP TABLE "payload"."_research_support_v_version_contacts" CASCADE;
  DROP TABLE "payload"."admissions_overview_stats" CASCADE;
  DROP TABLE "payload"."_admissions_overview_v_version_stats" CASCADE;
  DROP TABLE "payload"."admissions_counselling_steps" CASCADE;
  DROP TABLE "payload"."admissions_counselling_b_category_steps" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_instructions" CASCADE;
  DROP TABLE "payload"."admissions_support_contacts" CASCADE;
  DROP TABLE "payload"."_admissions_support_v_version_enquiry_phones" CASCADE;
  DROP TABLE "payload"."admissions_by_degree_criteria" CASCADE;
  DROP TABLE "payload"."examinations_syllabus_semesters" CASCADE;
  DROP TABLE "payload"."_examinations_syllabus_v_version_full_syllabuses" CASCADE;
  DROP TABLE "payload"."_placements_alumni_v_version_countries" CASCADE;
  DROP TABLE "payload"."_site_faculty_profile_v_version_department_names" CASCADE;
  DROP TABLE "payload"."admissions_policies_conduct_points" CASCADE;
  DROP TABLE "payload"."_admissions_policies_v_version_conduct_points" CASCADE;
  DROP TABLE "payload"."_iqac_minutes_v_version_documents" CASCADE;
  DROP TABLE "payload"."_iqac_minutes_v" CASCADE;
  DROP TABLE "payload"."about_disclosures_documents" CASCADE;
  DROP TABLE "payload"."about_disclosures" CASCADE;
  DROP TABLE "payload"."academics_quick_nav_links" CASCADE;
  DROP TABLE "payload"."academics_quick_nav_section_links" CASCADE;
  DROP TABLE "payload"."academics_quick_nav" CASCADE;
  DROP TABLE "payload"."_placements_shared_v_version_menu" CASCADE;
  DROP TABLE "payload"."_placements_shared_v" CASCADE;
  DROP TABLE "payload"."_research_about_rdc_v_version_paragraphs" CASCADE;
  DROP TABLE "payload"."_research_about_rdc_v_version_stats" CASCADE;
  DROP TABLE "payload"."_research_about_rdc_v" CASCADE;
  DROP TABLE "payload"."research_committees_committees" CASCADE;
  DROP TABLE "payload"."research_committees" CASCADE;
  DROP TABLE "payload"."research_scholars_b4_columns" CASCADE;
  DROP TABLE "payload"."research_scholars_b4_rows" CASCADE;
  DROP TABLE "payload"."research_scholars_b6_items" CASCADE;
  DROP TABLE "payload"."research_scholars" CASCADE;
  DROP TABLE "payload"."research_doctoral_faculty_b2_items" CASCADE;
  DROP TABLE "payload"."research_doctoral_faculty_b4_items" CASCADE;
  DROP TABLE "payload"."research_doctoral_faculty_b6_items" CASCADE;
  DROP TABLE "payload"."research_doctoral_faculty_b8_items" CASCADE;
  DROP TABLE "payload"."research_doctoral_faculty" CASCADE;
  DROP TABLE "payload"."_research_publications_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_research_publications_v_version_b5_columns" CASCADE;
  DROP TABLE "payload"."_research_publications_v_version_b5_rows" CASCADE;
  DROP TABLE "payload"."_research_publications_v" CASCADE;
  DROP TABLE "payload"."_research_entrepreneurship_v_version_b5_items" CASCADE;
  DROP TABLE "payload"."_research_entrepreneurship_v" CASCADE;
  DROP TABLE "payload"."clubs_list_clubs" CASCADE;
  DROP TABLE "payload"."clubs_list" CASCADE;
  DROP TABLE "payload"."_clubs_events_v_version_events" CASCADE;
  DROP TABLE "payload"."_clubs_events_v" CASCADE;
  DROP TABLE "payload"."_clubs_apex_v_version_facts" CASCADE;
  DROP TABLE "payload"."_clubs_apex_v_version_domains" CASCADE;
  DROP TABLE "payload"."_clubs_apex_v_version_collection" CASCADE;
  DROP TABLE "payload"."_clubs_apex_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_apex_v" CASCADE;
  DROP TABLE "payload"."clubs_ewb_facts" CASCADE;
  DROP TABLE "payload"."clubs_ewb_domains" CASCADE;
  DROP TABLE "payload"."clubs_ewb_collection" CASCADE;
  DROP TABLE "payload"."clubs_ewb_memories" CASCADE;
  DROP TABLE "payload"."clubs_ewb" CASCADE;
  DROP TABLE "payload"."clubs_scope_facts" CASCADE;
  DROP TABLE "payload"."clubs_scope_domains" CASCADE;
  DROP TABLE "payload"."clubs_scope_collection" CASCADE;
  DROP TABLE "payload"."clubs_scope_memories" CASCADE;
  DROP TABLE "payload"."clubs_scope_tool_stats" CASCADE;
  DROP TABLE "payload"."clubs_scope" CASCADE;
  DROP TABLE "payload"."clubs_robotics_objectives" CASCADE;
  DROP TABLE "payload"."clubs_robotics_collaborations" CASCADE;
  DROP TABLE "payload"."clubs_robotics_achievements" CASCADE;
  DROP TABLE "payload"."clubs_robotics_pillars" CASCADE;
  DROP TABLE "payload"."clubs_robotics_projects" CASCADE;
  DROP TABLE "payload"."clubs_robotics_events" CASCADE;
  DROP TABLE "payload"."clubs_robotics_memories" CASCADE;
  DROP TABLE "payload"."clubs_robotics" CASCADE;
  DROP TABLE "payload"."student_life_sports_hero_words" CASCADE;
  DROP TABLE "payload"."student_life_sports_stats" CASCADE;
  DROP TABLE "payload"."student_life_sports_motto_lines" CASCADE;
  DROP TABLE "payload"."student_life_sports_legacy_paragraphs" CASCADE;
  DROP TABLE "payload"."student_life_sports_sports" CASCADE;
  DROP TABLE "payload"."student_life_sports_more_photos" CASCADE;
  DROP TABLE "payload"."student_life_sports_quota_stats" CASCADE;
  DROP TABLE "payload"."student_life_sports_quota_docs" CASCADE;
  DROP TABLE "payload"."student_life_sports_trainers" CASCADE;
  DROP TABLE "payload"."student_life_sports_accolades" CASCADE;
  DROP TABLE "payload"."student_life_sports_closing_buttons" CASCADE;
  DROP TABLE "payload"."student_life_sports" CASCADE;
  DROP TABLE "payload"."departments_profile_departments" CASCADE;
  DROP TABLE "payload"."departments_profile" CASCADE;
  DROP TABLE "payload"."_departments_objectives_v_version_peos" CASCADE;
  DROP TABLE "payload"."_departments_objectives_v" CASCADE;
  DROP TABLE "payload"."departments_achievements_achievements" CASCADE;
  DROP TABLE "payload"."departments_achievements_roll_of_honour" CASCADE;
  DROP TABLE "payload"."departments_achievements" CASCADE;
  DROP TABLE "payload"."departments_publications_publications" CASCADE;
  DROP TABLE "payload"."departments_publications" CASCADE;
  DROP TABLE "payload"."_departments_committees_v_version_committees" CASCADE;
  DROP TABLE "payload"."_departments_committees_v" CASCADE;
  DROP TABLE "payload"."departments_curriculum_branches" CASCADE;
  DROP TABLE "payload"."departments_curriculum" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_ds_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_ds_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_ds_v" CASCADE;
  DROP TABLE "payload"."syllabus_eee_courses" CASCADE;
  DROP TABLE "payload"."syllabus_eee_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_eee" CASCADE;
  DROP TABLE "payload"."_syllabus_aeronautical_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_aeronautical_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_aeronautical_v" CASCADE;
  DROP TABLE "payload"."_admissions_mlrit_story_v_version_letters" CASCADE;
  DROP TABLE "payload"."_admissions_mlrit_story_v" CASCADE;
  DROP TABLE "payload"."site_chatbot_questions" CASCADE;
  DROP TABLE "payload"."site_chatbot_quick_links" CASCADE;
  DROP TABLE "payload"."site_chatbot_page_buttons" CASCADE;
  DROP TABLE "payload"."site_chatbot" CASCADE;
  DROP TABLE "payload"."site_search_suggestions" CASCADE;
  DROP TABLE "payload"."site_search_quick_links" CASCADE;
  DROP TABLE "payload"."site_search" CASCADE;
  DROP TABLE "payload"."site_not_found" CASCADE;
  DROP TABLE "payload"."_about_messages_dean_v" CASCADE;
  DROP TABLE "payload"."_admissions_how_to_apply_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_admissions_how_to_apply_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_admissions_how_to_apply_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_admissions_how_to_apply_v_version_b5_items" CASCADE;
  DROP TABLE "payload"."_admissions_how_to_apply_v" CASCADE;
  DROP TABLE "payload"."campus_sports_b4_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b5_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b7_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b9_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b11_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b13_items" CASCADE;
  DROP TABLE "payload"."campus_sports_b15_items" CASCADE;
  DROP TABLE "payload"."campus_sports" CASCADE;
  DROP TYPE "payload"."enum__iqac_minutes_v_version_status";
  DROP TYPE "payload"."enum_about_disclosures_status";
  DROP TYPE "payload"."enum_academics_quick_nav_status";
  DROP TYPE "payload"."enum__placements_shared_v_version_status";
  DROP TYPE "payload"."enum__research_about_rdc_v_version_status";
  DROP TYPE "payload"."enum_research_committees_status";
  DROP TYPE "payload"."enum_research_scholars_status";
  DROP TYPE "payload"."enum_research_doctoral_faculty_status";
  DROP TYPE "payload"."enum__research_publications_v_version_status";
  DROP TYPE "payload"."enum__research_entrepreneurship_v_version_status";
  DROP TYPE "payload"."enum_clubs_list_status";
  DROP TYPE "payload"."enum__clubs_events_v_version_status";
  DROP TYPE "payload"."enum__clubs_apex_v_version_status";
  DROP TYPE "payload"."enum_clubs_ewb_status";
  DROP TYPE "payload"."enum_clubs_scope_status";
  DROP TYPE "payload"."enum_clubs_robotics_status";
  DROP TYPE "payload"."enum_student_life_sports_status";
  DROP TYPE "payload"."enum_departments_profile_status";
  DROP TYPE "payload"."enum__departments_objectives_v_version_status";
  DROP TYPE "payload"."enum_departments_achievements_status";
  DROP TYPE "payload"."enum_departments_publications_status";
  DROP TYPE "payload"."enum__departments_committees_v_version_status";
  DROP TYPE "payload"."enum_departments_curriculum_status";
  DROP TYPE "payload"."enum__syllabus_cse_ds_v_version_status";
  DROP TYPE "payload"."enum_syllabus_eee_status";
  DROP TYPE "payload"."enum__syllabus_aeronautical_v_version_status";
  DROP TYPE "payload"."enum__admissions_mlrit_story_v_version_status";
  DROP TYPE "payload"."enum_site_chatbot_status";
  DROP TYPE "payload"."enum_site_search_status";
  DROP TYPE "payload"."enum_site_not_found_status";
  DROP TYPE "payload"."enum__about_messages_dean_v_version_status";
  DROP TYPE "payload"."enum__admissions_how_to_apply_v_version_status";
  DROP TYPE "payload"."enum_campus_sports_status";`)
}
