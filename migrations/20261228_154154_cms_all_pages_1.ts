import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Tables for every page section. Only adds. Split in parts, each in its own
 * transaction: all of it at once needs more locks than the live database has.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum__iqac_nav_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_financials_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__student_life_nss_reports_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_admissions_quick_nav_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__placements_overview_hero_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_overview_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_areas_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_facilities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_centers_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_sponsored_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_ipfc_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_patents_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_consultancy_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_index_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_activities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_detail_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_code_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_cie_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_student_life_facilities_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_student_life_discover_mlr_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_reels_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_intake_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_placements_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_mous_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_labels_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_cse_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_ece_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_mechanical_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_composition_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_site_menu_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_site_side_buttons_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_messages_principal_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_campus_hostels_status" AS ENUM('draft', 'published');
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'iqac/nav';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'iqac/distinctiveness';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'iqac/minutes';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'iqac/policies';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/financials';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/disclosures';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'student-life/nss-reports';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'admissions/quick-nav';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'academics/quick-nav';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'placements/shared';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'placements/overview-hero';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/quick-nav';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/overview';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/about-rdc';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/areas';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/committees';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/facilities';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/centers';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/sponsored-projects';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/scholars';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/doctoral-faculty';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/ipfc';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/publications';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/patents';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/consultancy';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/entrepreneurship';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'research/policies';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'examinations/menu';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'campus/transport';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/index';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/list';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/activities';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/events';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/memories';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/detail';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/apex';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/came';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/code';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/ewb';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/scope';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/cie';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'clubs/robotics';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'student-life/sports';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'student-life/facilities';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'student-life/discover-mlr';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/profile';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/reels';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/objectives';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/labs';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/intake';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/achievements';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/publications';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/placements';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/mous';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/committees';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/subjects';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/labels';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'departments/curriculum';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/documents';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/cse';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/cse-ds';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/aiml';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/ece';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/eee';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/mechanical';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'syllabus/aeronautical';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/composition';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/quick-nav';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'admissions/mlrit-story';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/menu';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/side-buttons';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/chatbot';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/search';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'site/not-found';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/messages-principal';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'about/messages-dean';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'admissions/how-to-apply';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'admissions/eligibility';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'admissions/fee-structure';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'campus/hostels';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'campus/sports';
  ALTER TYPE "payload"."enum_users_sections" ADD VALUE IF NOT EXISTS 'campus/cafeteria';
  CREATE TABLE "payload"."home_testimonials_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"linkedin" varchar,
  	"twitter" varchar,
  	"youtube" varchar,
  	"github" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_recruiters_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_overview_functions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_feedback_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_annual_reports_v_version_report_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link" varchar,
  	"is_external" varchar,
  	"is_latest" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_coe_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_coe_v_version_milestone_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"event" varchar,
  	"note" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."about_overview_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_vision_mission_value_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_academics_overview_v_version_framework_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_fees_fee_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"programme" varchar,
  	"tuition" varchar,
  	"total" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_fees_v_version_other_fees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"amount" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_placements_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"role" varchar,
  	"package_amount" varchar,
  	"offers" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_innovation_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_clubs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_placements_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_innovation_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_clubs_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_lead_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_photo_essay" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"href" varchar,
  	"img" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_brief_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_archive_stories" (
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
  CREATE TABLE "payload"."examinations_downloads_policy_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_fee_results_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_pyqs_pg_papers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_regulations_v_version_regulation_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"title" varchar,
  	"years" varchar,
  	"status" varchar,
  	"summary" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_timetable_external_v_version_timetables" (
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
  CREATE TABLE "payload"."iqac_naac_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_global_certification_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_placements_industry_readiness_v_version_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_overview_v_version_explore_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"desc" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_overview_v_version_memory_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"alt" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_overview_values_first_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"photo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_overview_v_version_values_first_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"photo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_instructions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_schedules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"rounds" varchar,
  	"note" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_phone_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_support_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"search_words" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_scholarships_v_version_scholarships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"amount" varchar,
  	"eligibility" varchar,
  	"benefit" varchar,
  	"how_to_apply" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_syllabus_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"short_name" varchar,
  	"name" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_syllabus_v_version_regulations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_alumni_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"country" varchar,
  	"company" varchar,
  	"location" varchar,
  	"role" varchar,
  	"package" varchar,
  	"logo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_about_internal_governance_v_version_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"message" varchar,
  	"accent" varchar,
  	"video" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_policies_criteria_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_policies_v_version_criteria_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_nav_v_version_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_nav_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__iqac_nav_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."about_financials_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_financials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'Governance',
  	"header_title" varchar DEFAULT 'Financial Statements',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'Audited financial statements of the institution, published year-wise.',
  	"heading" varchar DEFAULT 'Statements',
  	"intro" varchar DEFAULT 'Year-wise financial statements hosted on the institutional file server.',
  	"open_label" varchar DEFAULT 'Open →',
  	"_status" "payload"."enum_about_financials_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_student_life_nss_reports_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_nss_reports_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'Student Life',
  	"version_header_title" varchar DEFAULT 'NSS Event Reports',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'Annual reports and event reports from the National Service Scheme cell at MLRIT.',
  	"version_heading" varchar DEFAULT 'Reports',
  	"version_intro" varchar DEFAULT 'NSS reports hosted on the institutional file server.',
  	"version_open_label" varchar DEFAULT 'Open →',
  	"version__status" "payload"."enum__student_life_nss_reports_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."admissions_quick_nav_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_quick_nav_section_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"anchor" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_quick_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_admissions_quick_nav_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_placements_overview_hero_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_overview_hero_v_version_recruiters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_overview_hero_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'Training & Placement Cell',
  	"version_heading_lead" varchar DEFAULT 'Where',
  	"version_heading_italic" varchar DEFAULT 'careers',
  	"version_heading_end" varchar DEFAULT 'take flight.',
  	"version_intro_lead" varchar DEFAULT 'Twenty-one years. Thousands of alumni across Fortune-500 companies, global MNCs and high-growth startups. Every year, MLRIT places',
  	"version_intro_bold" varchar DEFAULT '81%+ of its graduates',
  	"version_intro_tail" varchar DEFAULT '— this is what makes it possible.',
  	"version_stat_word" varchar DEFAULT 'Highlight',
  	"version_recruiters_heading" varchar DEFAULT 'Recent Recruiters',
  	"version_primary_button" varchar DEFAULT 'View Placement Statistics →',
  	"version_primary_button_link" varchar DEFAULT '/placements/statistics',
  	"version_secondary_button" varchar DEFAULT 'Reach Placements Cell',
  	"version_secondary_button_link" varchar DEFAULT '/placements/support',
  	"version__status" "payload"."enum__placements_overview_hero_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_overview_v_version_projects_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v_version_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v_version_centres" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"description" varchar,
  	"areas" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v_version_policies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v_version_publication_years" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"count" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v_version_office_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_overview_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_projects_eyebrow" varchar DEFAULT '04 · Sponsored Research Projects',
  	"version_projects_title" varchar DEFAULT 'Externally funded research,',
  	"version_projects_accent" varchar DEFAULT 'at scale.',
  	"version_projects_intro" varchar DEFAULT 'MLRIT faculty lead funded projects from national agencies and industry partners — from initial proposal through completion and outcome reporting.',
  	"version_partners_heading" varchar DEFAULT 'Funding Partners',
  	"version_projects_button" varchar DEFAULT 'View All Projects →',
  	"version_projects_link" varchar DEFAULT '/research/sponsored-projects',
  	"version_centres_eyebrow" varchar DEFAULT '05 · Research Centres',
  	"version_centres_title" varchar DEFAULT 'Three JNTUH-recognised centres carry',
  	"version_centres_accent" varchar DEFAULT 'the day-to-day work.',
  	"version_centres_intro" varchar DEFAULT 'Each centre hosts doctoral scholars, runs sponsored projects, and produces the bulk of the institute''s peer-reviewed publications and patents.',
  	"version_centres_button" varchar DEFAULT 'View Research Centres in detail →',
  	"version_centres_link" varchar DEFAULT '/research/centers',
  	"version_policies_eyebrow" varchar DEFAULT '07 · Research Policies',
  	"version_policies_title" varchar DEFAULT 'Four approved policies',
  	"version_policies_accent" varchar DEFAULT 'govern all research.',
  	"version_policies_intro" varchar DEFAULT 'All research activity at MLRIT is governed by four formal policies, reviewed periodically by the R&D Committee.',
  	"version_policies_button" varchar DEFAULT 'View Policies & Forms in full →',
  	"version_policies_link" varchar DEFAULT '/research/policies',
  	"version_publications_eyebrow" varchar DEFAULT '08 · Publications',
  	"version_publications_title" varchar DEFAULT 'Peer-reviewed research output',
  	"version_publications_accent" varchar DEFAULT 'since 2016.',
  	"version_publications_intro" varchar DEFAULT 'MLRIT faculty and scholars publish in SCI, Scopus, UGC-CARE and ABDC-indexed journals and conferences. Year-wise consolidated lists are maintained by the R&D Cell.',
  	"version_publications_button" varchar DEFAULT 'View All Publications →',
  	"version_publications_link" varchar DEFAULT '/research/publications',
  	"version_patents_button" varchar DEFAULT 'View Patents →',
  	"version_patents_link" varchar DEFAULT '/research/patents',
  	"version_contact_eyebrow" varchar DEFAULT '10 · Contact Us',
  	"version_contact_title" varchar DEFAULT 'Reach the',
  	"version_contact_accent" varchar DEFAULT 'Dean Research.',
  	"version_contact_intro" varchar DEFAULT 'For sponsored projects, research scholars, publications, patents, consultancy, or any research-related enquiry — write or call directly.',
  	"version_contact_role" varchar DEFAULT 'Dean — Research & Development',
  	"version_contact_name" varchar DEFAULT 'Dr. T. Arun Kumar',
  	"version_contact_institute" varchar DEFAULT 'MLR Institute of Technology',
  	"version_phone_label" varchar DEFAULT 'Phone',
  	"version_phone" varchar DEFAULT '+91 94914 65303',
  	"version_email_label" varchar DEFAULT 'Email',
  	"version_email" varchar DEFAULT 'deanresearch@mlrit.ac.in',
  	"version_office_label" varchar DEFAULT 'Office',
  	"version_contact_button" varchar DEFAULT 'Write to the Dean Research',
  	"version__status" "payload"."enum__research_overview_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_areas_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"areas" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_areas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT '02 · Research Areas & Thrust Areas',
  	"title_lead" varchar DEFAULT 'Where MLRIT research',
  	"title_accent" varchar DEFAULT 'is focused.',
  	"intro" varchar DEFAULT 'Research at MLRIT spans six departments — each with defined thrust areas aligned to industry need, national priority programmes, and doctoral supervisor expertise.',
  	"_status" "payload"."enum_research_areas_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_facilities_v_version_labs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_facilities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT '06 · Research Facilities',
  	"version_title_lead" varchar DEFAULT 'Labs and resources that',
  	"version_title_accent" varchar DEFAULT 'support the work.',
  	"version_intro" varchar DEFAULT 'MLRIT''s three research centres operate purpose-built laboratories backed by industry-grade tooling. Faculty and scholars get day-to-day access to the resources they need.',
  	"version__status" "payload"."enum__research_facilities_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_centers_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_centers_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_centers_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_centers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'Centre 01 / CSE',
  	"b1_title" varchar DEFAULT 'Computer Science and Engineering',
  	"b1_italic" varchar DEFAULT 'Research Centre',
  	"b2_text" varchar DEFAULT 'The CSE centre supports doctoral research and sponsored projects in machine learning, data engineering, software engineering, cyber security and cloud computing. Scholars work alongside faculty in the AI/ML lab and the centre’s high-performance compute facility. The centre is JNTUH-recognised, with full-time and part-time research scholars under recognised supervisors.',
  	"b4_eyebrow" varchar DEFAULT 'Centre 02 / ECE',
  	"b4_title" varchar DEFAULT 'Electronics and Communication',
  	"b4_italic" varchar DEFAULT 'Research Centre',
  	"b5_text" varchar DEFAULT 'The ECE centre advances research in VLSI design, embedded and IoT systems, wireless communications and signal processing. Industry-grade EDA tooling — Cadence, Synopsys, Xilinx — supports both teaching and doctoral work. Research scholars contribute to sponsored projects from DST, DRDO, and industry sponsors in the semiconductor and telecom space.',
  	"b7_eyebrow" varchar DEFAULT 'Centre 03 / Mechanical',
  	"b7_title" varchar DEFAULT 'Mechanical Engineering',
  	"b7_italic" varchar DEFAULT 'Research Centre',
  	"b8_text" varchar DEFAULT 'Mechanical Engineering research at MLRIT spans composite materials, thermal and fluid engineering, manufacturing processes, robotics and renewable energy. Hands-on laboratories — including CNC, 3D-printing and materials testing — support both experimental and computational work. The centre collaborates with aerospace and manufacturing partners on applied projects.',
  	"_status" "payload"."enum_research_centers_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_sponsored_projects_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_sponsored_projects_b4_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_sponsored_projects_b4_rows" (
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
  CREATE TABLE "payload"."research_sponsored_projects_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_sponsored_projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b2_eyebrow" varchar DEFAULT 'Ongoing Projects',
  	"b2_title" varchar DEFAULT 'Selected projects',
  	"b2_italic" varchar DEFAULT 'currently underway.',
  	"b3_text" varchar DEFAULT 'A snapshot of funded projects from the three departmental research centres.',
  	"b5_eyebrow" varchar DEFAULT 'Funding Partners',
  	"b5_title" varchar DEFAULT 'Where our research',
  	"b5_italic" varchar DEFAULT 'grants come from.',
  	"b6_text" varchar DEFAULT 'MLRIT faculty have secured grants from a broad mix of central agencies and industry.',
  	"b8_eyebrow" varchar DEFAULT 'Proposal Support',
  	"b8_title" varchar DEFAULT 'Faculty: working on',
  	"b8_italic" varchar DEFAULT 'a grant proposal?',
  	"b9_text" varchar DEFAULT 'The R&D Cell helps with budgeting, agency selection, formatting and reviewer-style internal review before submission.',
  	"b10_label" varchar DEFAULT 'Talk to the R&D Cell',
  	"b10_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"_status" "payload"."enum_research_sponsored_projects_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_ipfc_v_version_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_ipfc_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_ipfc_v_version_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_ipfc_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b2_text" varchar DEFAULT 'The centre supports the complete intellectual property lifecycle — prior-art search, drafting, filing, prosecution, and commercialisation — for the institute community and the wider MSME ecosystem.',
  	"version_b3_eyebrow" varchar DEFAULT 'Who we serve',
  	"version_b3_title" varchar DEFAULT 'Five primary',
  	"version_b3_italic" varchar DEFAULT 'beneficiary groups.',
  	"version_b5_eyebrow" varchar DEFAULT 'What we do',
  	"version_b5_title" varchar DEFAULT 'Services across',
  	"version_b5_italic" varchar DEFAULT 'the IP lifecycle.',
  	"version_b7_eyebrow" varchar DEFAULT 'Contact',
  	"version_b7_title" varchar DEFAULT 'Have an invention',
  	"version_b7_italic" varchar DEFAULT 'to protect?',
  	"version_b8_text" varchar DEFAULT 'Write to the IPFC — we respond within three working days.',
  	"version_b9_label" varchar DEFAULT 'Email the IPFC',
  	"version_b9_href" varchar DEFAULT 'mailto:ipfc@mlrit.ac.in',
  	"version__status" "payload"."enum__research_ipfc_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_patents_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_patents_b3_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_patents_b3_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"c4" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_patents_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_patents_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_patents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b2_eyebrow" varchar DEFAULT 'Granted',
  	"b2_title" varchar DEFAULT 'Recently granted',
  	"b2_italic" varchar DEFAULT 'patents.',
  	"b4_eyebrow" varchar DEFAULT 'Published',
  	"b4_title" varchar DEFAULT 'Recently published',
  	"b4_italic" varchar DEFAULT 'patents.',
  	"b6_eyebrow" varchar DEFAULT 'How to file',
  	"b6_title" varchar DEFAULT 'The filing process',
  	"b6_italic" varchar DEFAULT 'at MLRIT.',
  	"b7_text" varchar DEFAULT 'Faculty and students approach the IPFC with an invention disclosure. From there, the centre runs the full process.',
  	"_status" "payload"."enum_research_patents_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_consultancy_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_consultancy_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_consultancy_v_version_b6_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_consultancy_v_version_b6_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"c4" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_consultancy_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'Service Categories',
  	"version_b1_title" varchar DEFAULT 'What we can',
  	"version_b1_italic" varchar DEFAULT 'take on.',
  	"version_b3_eyebrow" varchar DEFAULT 'Engagement Process',
  	"version_b3_title" varchar DEFAULT 'How an engagement',
  	"version_b3_italic" varchar DEFAULT 'runs.',
  	"version_b5_eyebrow" varchar DEFAULT 'Executive Development',
  	"version_b5_title" varchar DEFAULT 'EDP',
  	"version_b5_italic" varchar DEFAULT 'programmes.',
  	"version_b7_text" varchar DEFAULT 'Delivery options include in-person weekend cohorts at MLRIT, client-site delivery, online/hybrid sessions via Zoom or Teams, and customised organisational tracks.',
  	"version_b8_eyebrow" varchar DEFAULT 'Engage MLRIT',
  	"version_b8_title" varchar DEFAULT 'Start a',
  	"version_b8_italic" varchar DEFAULT 'conversation.',
  	"version_b9_text" varchar DEFAULT 'Submit a one-page brief to the R&D Cell; we respond within two working days with faculty recommendations and next steps.',
  	"version_b10_label" varchar DEFAULT 'Email the R&D Cell',
  	"version_b10_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"version__status" "payload"."enum__research_consultancy_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_index_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_index" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar DEFAULT 'Chapter 04 · Campus',
  	"hero_heading" varchar DEFAULT 'The clubs of',
  	"hero_heading_muted" varchar DEFAULT 'MLRIT.',
  	"hero_text" varchar DEFAULT 'Fourteen student-led communities on the Dundigal campus. Technical, cultural, sport, department, service — every branch and every corner has a room to walk into.',
  	"wall_count" varchar DEFAULT 'The wall · {shown} of {total}',
  	"wall_heading" varchar DEFAULT 'Pick a room to walk into.',
  	"all_label" varchar DEFAULT 'All',
  	"explore_club_label" varchar DEFAULT 'Explore club',
  	"closing_eyebrow" varchar DEFAULT 'Your turn',
  	"closing_heading" varchar DEFAULT 'Find your people.',
  	"closing_text" varchar DEFAULT 'Walk into any meeting. Bring your curiosity. First year or final year, any branch — the door is open.',
  	"closing_button" varchar DEFAULT 'Explore student life',
  	"closing_link" varchar DEFAULT '/student-life',
  	"_status" "payload"."enum_clubs_index_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_activities_v_version_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_activities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__clubs_activities_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_detail" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"all_clubs_label" varchar DEFAULT 'All Clubs & Societies',
  	"title_word" varchar DEFAULT 'Club',
  	"members_word" varchar DEFAULT 'members',
  	"about_eyebrow" varchar DEFAULT 'About the club',
  	"plain_about_heading" varchar DEFAULT 'About the club',
  	"what_heading" varchar DEFAULT 'What is {club}?',
  	"why_heading" varchar DEFAULT 'Why {club}?',
  	"activities_heading" varchar DEFAULT 'What do they do?',
  	"recognition_heading" varchar DEFAULT 'Achievements & recognition',
  	"events_eyebrow" varchar DEFAULT 'Event posters',
  	"events_heading" varchar DEFAULT 'On the',
  	"events_heading_accent" varchar DEFAULT 'floor',
  	"events_note" varchar DEFAULT 'Hover a poster for details, or click through to the real recap.',
  	"events_note_no_posters" varchar DEFAULT 'Placeholder artwork for now — hover a poster for details, or click through to the real recap.',
  	"events_note_no_links" varchar DEFAULT 'Sample posters for now — real event artwork drops in here soon. Hover a poster for details.',
  	"view_post_label" varchar DEFAULT 'View post',
  	"sample_poster_label" varchar DEFAULT 'Sample poster',
  	"view_instagram_label" varchar DEFAULT 'View on Instagram',
  	"memory_eyebrow" varchar DEFAULT 'Memory lane',
  	"memory_heading" varchar DEFAULT 'Moments from',
  	"closing_heading" varchar DEFAULT 'Want in?',
  	"closing_heading_accent" varchar DEFAULT 'Reach out to {club}.',
  	"closing_text" varchar DEFAULT 'Drop by a session, follow the club on campus, or ask your student coordinator how to join.',
  	"join_label" varchar DEFAULT 'Join {club}',
  	"explore_label" varchar DEFAULT 'Explore student life',
  	"explore_link" varchar DEFAULT '/student-life',
  	"_status" "payload"."enum_clubs_detail_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."clubs_code_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_code_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_code_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_code_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_code" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/code-hero.mp4',
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · CODE · Department Programming Club',
  	"scroll_label" varchar DEFAULT 'Scroll',
  	"quote" varchar DEFAULT 'From your first Hello, World to your final system design interview.',
  	"quote_eyebrow" varchar DEFAULT 'CODE · MLRIT',
  	"about_heading" varchar DEFAULT 'What is CODE Club?',
  	"about_text" varchar DEFAULT 'CODE Club is the department-level programming home for every year — from a first "Hello, World" to final-year system design interviews. Syntax and system design live years apart in the syllabus, so CODE Club exists to keep them connected — through weekly problem sets, peer debugging, and placement-focused prep.',
  	"how_eyebrow" varchar DEFAULT 'How it works',
  	"how_heading" varchar DEFAULT 'Four habits. Every year.',
  	"book_mark" varchar DEFAULT 'CODE · MLRIT',
  	"cover_title" varchar DEFAULT 'What
  We Do?',
  	"cover_text" varchar DEFAULT 'Four habits, every year — problem sets, debugging, placement prep, and guided projects.',
  	"open_hint" varchar DEFAULT 'Click to open',
  	"prev_hint" varchar DEFAULT '← prev',
  	"next_hint" varchar DEFAULT 'next →',
  	"close_hint" varchar DEFAULT 'close →',
  	"collection_number" varchar DEFAULT '02',
  	"collection_heading" varchar DEFAULT 'Collection',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Moments from CODE',
  	"memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"_status" "payload"."enum_clubs_code_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."clubs_cie_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_about_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_vision_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_rooms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"logo" varchar,
  	"name" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kind" varchar,
  	"date" varchar,
  	"body" varchar,
  	"poster" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"caption" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_cie" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · Centre for Innovation & Entrepreneurship',
  	"hero_image" varchar DEFAULT '/images/clubs/cie-hero.svg',
  	"hero_image_alt" varchar DEFAULT 'CIE — Centre for Innovation and Entrepreneurship',
  	"hero_eyebrow" varchar DEFAULT 'Ideate · Build · Innovate',
  	"hero_heading" varchar DEFAULT 'Where ideas become real ventures.',
  	"hero_text" varchar DEFAULT 'A student-driven community of builders, designers, writers and first-time founders — turning curiosity into shipped work through projects, workshops, hackathons and mentorship.',
  	"site_button" varchar DEFAULT 'Visit mlritcie.in',
  	"site_link" varchar DEFAULT 'https://mlritcie.in',
  	"read_on_button" varchar DEFAULT 'Read on',
  	"about_chapter" varchar DEFAULT '§ Chapter Two',
  	"about_number" varchar DEFAULT '02',
  	"about_eyebrow" varchar DEFAULT 'About · The room',
  	"about_heading" varchar DEFAULT 'A student-run incubator, built for building.',
  	"band_image" varchar DEFAULT '/images/clubs/cie/gallery/cie.jpg',
  	"band_label" varchar DEFAULT '§ Field notes · The floor',
  	"band_quote" varchar DEFAULT 'Every idea starts somewhere.',
  	"vision_eyebrow" varchar DEFAULT 'Vision & Mission',
  	"pillars_eyebrow" varchar DEFAULT 'Six pillars · How we work',
  	"pillars_heading" varchar DEFAULT 'Six ways of moving.',
  	"pillars_range" varchar DEFAULT '§ 01 → 06',
  	"pillar_word" varchar DEFAULT 'Pillar',
  	"rooms_backdrop" varchar DEFAULT '/images/clubs/cie/decor/beam.svg',
  	"rooms_eyebrow" varchar DEFAULT 'What''s inside',
  	"rooms_heading" varchar DEFAULT 'Four rooms. Four teams.',
  	"rooms_note" varchar DEFAULT '§ 04 / MP · CS · PD · SC',
  	"room_word" varchar DEFAULT 'Vertical',
  	"events_eyebrow" varchar DEFAULT 'Events',
  	"events_heading" varchar DEFAULT 'The record.',
  	"events_hint" varchar DEFAULT 'Hover any poster to read what it was.',
  	"facilities_eyebrow" varchar DEFAULT 'Facilities',
  	"facilities_heading" varchar DEFAULT 'Rooms we use.',
  	"numbers_chapter" varchar DEFAULT '§ Chapter Seven',
  	"numbers_eyebrow" varchar DEFAULT 'By the numbers',
  	"numbers_heading" varchar DEFAULT 'In practice.',
  	"values_eyebrow" varchar DEFAULT 'Core values',
  	"gallery_eyebrow" varchar DEFAULT 'Gallery',
  	"gallery_heading" varchar DEFAULT 'Living document.',
  	"gallery_button" varchar DEFAULT 'Full archive on mlritcie.in',
  	"gallery_link" varchar DEFAULT 'https://mlritcie.in/gallery',
  	"contact_eyebrow" varchar DEFAULT 'Get involved',
  	"contact_heading" varchar DEFAULT 'Bring the idea.',
  	"contact_text" varchar DEFAULT 'Any branch, any year. Walk in during club hours, or reach out on any channel below.',
  	"email_button" varchar DEFAULT 'Email us',
  	"address_label" varchar DEFAULT 'Address',
  	"address" varchar DEFAULT 'MLRIT, Dundigal,
  Hyderabad, Telangana 500043',
  	"emails_label" varchar DEFAULT 'Email',
  	"follow_label" varchar DEFAULT 'Follow',
  	"_status" "payload"."enum_clubs_cie_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."student_life_facilities_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag" varchar,
  	"description" varchar,
  	"cover" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_facilities_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"facility" varchar,
  	"image" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_facilities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'On-Campus Facilities',
  	"explore_label" varchar DEFAULT 'EXPLORE',
  	"gallery_hint" varchar DEFAULT 'drag or use ← → keys',
  	"_status" "payload"."enum_student_life_facilities_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."student_life_discover_mlr_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab" varchar,
  	"title" varchar,
  	"embed_url" varchar,
  	"iframe_title" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_discover_mlr" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Virtual Campus Tour',
  	"heading" varchar DEFAULT 'Explore MLRIT,',
  	"heading_italic" varchar DEFAULT 'from wherever you are.',
  	"intro" varchar DEFAULT 'Step inside every corner of our campus through official 360° panoramas — classrooms, labs, sports facilities, and more.',
  	"loading_text" varchar DEFAULT 'Loading tour…',
  	"error_title" varchar DEFAULT 'Tour unavailable',
  	"error_text" varchar DEFAULT 'This 360° view could not be loaded. Please try visiting',
  	"error_link_label" varchar DEFAULT 'the official tour page',
  	"error_link" varchar DEFAULT '/old/virtual-tour',
  	"error_text_end" varchar DEFAULT 'directly.',
  	"_status" "payload"."enum_student_life_discover_mlr_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_reels_v_version_reels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"reel_url" varchar,
  	"thumbnail" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_reels_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_reels_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_intake_intake" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"year" varchar,
  	"students" numeric,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_intake" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_intake_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_placements_v_version_placement_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_placements_v_version_internship_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_placements_v_version_internships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"company" varchar,
  	"type" varchar,
  	"students" varchar,
  	"year" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_placements_v_version_internship_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_placements_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_placements_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_departments_mous_v_version_mous" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"domain" varchar,
  	"logo" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_mous_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_mous_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_labels_obe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_labels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT '← Academics',
  	"back_link" varchar DEFAULT '/academics/undergraduate',
  	"hero_eyebrow" varchar DEFAULT 'Department ·',
  	"degree_label" varchar DEFAULT 'Degree',
  	"duration_label" varchar DEFAULT 'Duration',
  	"level_label" varchar DEFAULT 'Level',
  	"admissions_button" varchar DEFAULT 'Admissions',
  	"admissions_link" varchar DEFAULT '/admissions/overview',
  	"programme_button" varchar DEFAULT 'Read the programme',
  	"programme_link" varchar DEFAULT '#overview',
  	"reel_caption" varchar DEFAULT 'In their words',
  	"reel_button" varchar DEFAULT 'Watch reel',
  	"reel_close" varchar DEFAULT 'Close',
  	"reel_title" varchar DEFAULT 'Watch on Instagram',
  	"reel_hint" varchar DEFAULT 'Tap to open reel ↗',
  	"tab_overview" varchar DEFAULT 'Overview',
  	"tab_objectives" varchar DEFAULT 'Objectives and Outcomes',
  	"tab_faculty" varchar DEFAULT 'Faculty Profiles',
  	"tab_curriculum" varchar DEFAULT 'Curriculum',
  	"tab_achievements" varchar DEFAULT 'Achievements',
  	"tab_publications" varchar DEFAULT 'Publications and Research',
  	"tab_placements" varchar DEFAULT 'Internships and Placements',
  	"tab_mous" varchar DEFAULT 'MOUs',
  	"tab_committees" varchar DEFAULT 'Committees',
  	"nav_heading" varchar DEFAULT 'Quick Nav',
  	"nav_introduction" varchar DEFAULT 'Introduction',
  	"nav_vision" varchar DEFAULT 'Vision & Mission',
  	"nav_teaching" varchar DEFAULT 'Teaching',
  	"nav_history" varchar DEFAULT 'History',
  	"nav_labs" varchar DEFAULT 'Labs',
  	"nav_peos" varchar DEFAULT 'PEOs',
  	"nav_obe" varchar DEFAULT 'OBE',
  	"nav_handbook" varchar DEFAULT 'Handbook',
  	"nav_faculty" varchar DEFAULT 'All Faculty',
  	"nav_syllabus_pdfs" varchar DEFAULT 'Syllabus PDFs',
  	"nav_catalog" varchar DEFAULT 'Course Catalog',
  	"nav_explorer" varchar DEFAULT 'Syllabus Explorer',
  	"nav_first_year_pdf" varchar DEFAULT 'Syllabus PDF',
  	"nav_first_year" varchar DEFAULT 'Year 1 Syllabus',
  	"nav_mba_syllabus" varchar DEFAULT 'Syllabus',
  	"nav_achievements" varchar DEFAULT 'Achievements',
  	"nav_honour" varchar DEFAULT 'Roll of Honour',
  	"nav_publications" varchar DEFAULT 'Publications',
  	"nav_placements" varchar DEFAULT 'Placement Highlights',
  	"nav_internships" varchar DEFAULT 'Internships',
  	"nav_mous" varchar DEFAULT 'MOUs',
  	"nav_dac" varchar DEFAULT 'DAC',
  	"nav_pac" varchar DEFAULT 'PAC',
  	"nav_experts" varchar DEFAULT 'Domain Experts',
  	"intro_heading" varchar DEFAULT 'Introduction',
  	"hod_caption" varchar DEFAULT 'From the HOD''s Desk',
  	"vision_mission_heading" varchar DEFAULT 'Vision and Mission',
  	"vision_title" varchar DEFAULT 'Vision',
  	"mission_title" varchar DEFAULT 'Mission',
  	"teaching_heading" varchar DEFAULT 'Innovative Teaching Methodology',
  	"history_heading" varchar DEFAULT 'History of the Department',
  	"intake_title" varchar DEFAULT 'Year-Wise Student Intake',
  	"intake_tagline" varchar DEFAULT 'Growing Stronger Every Year',
  	"intake_unit" varchar DEFAULT 'STUDENTS',
  	"labs_heading" varchar DEFAULT 'Academic Laboratories ({count} Labs)',
  	"peos_heading" varchar DEFAULT 'Programme Educational Objectives',
  	"obe_heading" varchar DEFAULT 'Outcome Based Education (OBE)',
  	"obe_ug_title" varchar DEFAULT 'B.Tech',
  	"obe_pg_title" varchar DEFAULT 'M.Tech',
  	"handbook_heading" varchar DEFAULT 'Handbook',
  	"handbook_title" varchar DEFAULT 'Programme Handbook',
  	"handbook_body" varchar DEFAULT 'Comprehensive document covering curriculum, regulations, attendance, evaluation, code of conduct and all programme-level information.',
  	"handbook_contact" varchar DEFAULT 'Available from the department office. Contact your HOD or email',
  	"handbook_email" varchar DEFAULT 'info@mlrinstitutions.ac.in',
  	"faculty_heading" varchar DEFAULT 'Faculty Profiles',
  	"faculty_intro" varchar DEFAULT 'The department is led by a doctoral-strong team across teaching, research and industry engagement. Total faculty:',
  	"all_subjects" varchar DEFAULT 'All Subjects',
  	"view_profile" varchar DEFAULT 'View profile',
  	"achievements_heading" varchar DEFAULT 'Achievements',
  	"student_achievements" varchar DEFAULT 'Student Achievements',
  	"faculty_achievements" varchar DEFAULT 'Faculty Achievements',
  	"achievements_empty" varchar DEFAULT 'Faculty achievements for this department will be updated soon.',
  	"honour_heading" varchar DEFAULT 'Roll of Honour',
  	"honour_year" varchar DEFAULT 'Year',
  	"honour_name" varchar DEFAULT 'Name',
  	"honour_achievement" varchar DEFAULT 'Achievement',
  	"honour_score" varchar DEFAULT 'Score',
  	"honour_empty" varchar DEFAULT 'Student achievers, gold-medalists and university rank-holders are honoured each year.',
  	"publications_heading" varchar DEFAULT 'Publications and Research',
  	"publications_all" varchar DEFAULT 'All',
  	"publications_empty" varchar DEFAULT 'Faculty publications for this department are being compiled.',
  	"placements_heading" varchar DEFAULT 'Internships and Placements',
  	"placement_highlights" varchar DEFAULT 'Placement Highlights',
  	"internships_heading" varchar DEFAULT 'Internships',
  	"internship_count" varchar DEFAULT '{count} Students — {year}',
  	"placements_more" varchar DEFAULT 'See the full institute-wide placement performance on the',
  	"placements_more_link" varchar DEFAULT 'Placements page',
  	"placements_more_url" varchar DEFAULT '/placements',
  	"mous_heading" varchar DEFAULT 'MOUs',
  	"mous_intro" varchar DEFAULT 'Memorandums of Understanding with industry, research and academic organisations specific to this department.',
  	"mous_empty" varchar DEFAULT 'MoU details for this department will be added soon.',
  	"committees_heading" varchar DEFAULT 'Departmental Committees',
  	"committee_note" varchar DEFAULT 'Senior internal & external advisors shaping departmental direction.',
  	"_status" "payload"."enum_departments_labels_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_cse_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_cse_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_cse_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_cse_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_ece_courses" (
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
  CREATE TABLE "payload"."syllabus_ece_older_courses" (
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
  CREATE TABLE "payload"."syllabus_ece" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_ece_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_mechanical_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_mechanical_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_mechanical_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_mechanical_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_about_composition_v_version_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"department" varchar,
  	"name" varchar,
  	"designation" varchar,
  	"photo" varchar,
  	"borderless" varchar,
  	"faculty_slug" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_composition_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'About MLRIT',
  	"version_header_title" varchar DEFAULT 'Our',
  	"version_header_italic" varchar DEFAULT 'Composition.',
  	"version_header_intro" varchar DEFAULT 'The Deans, Associate Deans and Heads of Department who lead MLR Institute of Technology.',
  	"version_eyebrow" varchar DEFAULT 'Administration',
  	"version_title_lead" varchar DEFAULT 'Deans, Associate Deans',
  	"version_title_accent" varchar DEFAULT '& HoDs.',
  	"version_intro" varchar DEFAULT 'Deans and Associate Deans lead the institution''s academic and administrative wings; Heads of Department lead each academic department.',
  	"version__status" "payload"."enum__about_composition_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."site_menu_menus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"blurb" varchar,
  	"image" varchar,
  	"caption" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_menu_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"menu" varchar,
  	"column" varchar,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_menu_clubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"name" varchar,
  	"logo" varchar,
  	"initials" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_menu" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo" varchar DEFAULT '/legacy/mlrit-logo-main.png',
  	"institute_name" varchar DEFAULT 'MLR Institute of Technology',
  	"contact_label" varchar DEFAULT 'Contact',
  	"contact_href" varchar DEFAULT '/admissions/support',
  	"contact_label_mobile" varchar DEFAULT 'Contact the Institute',
  	"chronicles_label" varchar DEFAULT 'MLRIT Chronicles',
  	"chronicles_href" varchar DEFAULT '/chronicles',
  	"chronicles_badge" varchar DEFAULT 'New',
  	"explore_label" varchar DEFAULT 'Explore',
  	"photo_tag" varchar DEFAULT 'MLRIT',
  	"mobile_title" varchar DEFAULT 'Menu',
  	"club_label" varchar DEFAULT 'Club',
  	"quick_nav_title" varchar DEFAULT 'Quick Nav',
  	"_status" "payload"."enum_site_menu_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."site_side_buttons_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_side_buttons_sub_popup_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"note" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."site_side_buttons" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brochure_label" varchar DEFAULT 'Brochure',
  	"brochure_file_name" varchar DEFAULT 'MLRIT-Brochure-2026.pdf',
  	"resources_label" varchar DEFAULT 'Resources',
  	"popup_title" varchar DEFAULT 'Student Corner',
  	"popup_note" varchar DEFAULT 'Quick access to portals',
  	"sub_popup_title" varchar DEFAULT 'Syllabus & PYQs',
  	"_status" "payload"."enum_site_side_buttons_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_messages_principal_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'We believe that engineering education is most powerful when it is hands-on, industry-aligned and research-driven. At MLRIT, we have built that — across 11 departments, with a faculty team that mentors every student from the first class to the final capstone. Welcome to a place where ideas turn into engineering.',
  	"version_b1_attribution" varchar DEFAULT 'Dr. S.V.S. Prasad',
  	"version_b1_role" varchar DEFAULT 'Principal, MLR Institute of Technology',
  	"version_b2_text" varchar DEFAULT 'Under the Principal''s leadership, MLRIT has expanded into autonomous status, launched five new UG programmes, and grown its research-active doctoral faculty to over 25. The placement record — capped by the ₹51 LPA top package of 2026 — speaks to a curriculum that meets industry where industry is heading.',
  	"version_b3_label" varchar DEFAULT 'Explore academics →',
  	"version_b3_href" varchar DEFAULT '/academics',
  	"version__status" "payload"."enum__about_messages_principal_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."campus_hostels_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b5_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b5_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."campus_hostels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'Over 1,650 students call MLRIT home — a green, clean campus with fresh air, professional resident staff, and everything needed to study, rest, and grow.',
  	"b5_caption" varchar DEFAULT 'Study hours are mandatory in designated study rooms.',
  	"b6_eyebrow" varchar DEFAULT 'Contacts',
  	"b6_title" varchar DEFAULT 'Hostel Management',
  	"b6_italic" varchar DEFAULT 'team.',
  	"_status" "payload"."enum_campus_hostels_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  ALTER TABLE "payload"."home_hero" ADD COLUMN "primary_label" varchar DEFAULT 'Explore Programmes';
  ALTER TABLE "payload"."home_hero" ADD COLUMN "primary_href" varchar DEFAULT '#programs';
  ALTER TABLE "payload"."home_hero" ADD COLUMN "secondary_label" varchar DEFAULT 'About the Institute';
  ALTER TABLE "payload"."home_hero" ADD COLUMN "secondary_href" varchar DEFAULT '/about';
  ALTER TABLE "payload"."_home_hero_v" ADD COLUMN "version_primary_label" varchar DEFAULT 'Explore Programmes';
  ALTER TABLE "payload"."_home_hero_v" ADD COLUMN "version_primary_href" varchar DEFAULT '#programs';
  ALTER TABLE "payload"."_home_hero_v" ADD COLUMN "version_secondary_label" varchar DEFAULT 'About the Institute';
  ALTER TABLE "payload"."_home_hero_v" ADD COLUMN "version_secondary_href" varchar DEFAULT '/about';
  ALTER TABLE "payload"."home_stats" ADD COLUMN "ghost_number" varchar DEFAULT '01';
  ALTER TABLE "payload"."_home_stats_v" ADD COLUMN "version_ghost_number" varchar DEFAULT '01';
  ALTER TABLE "payload"."home_achievements" ADD COLUMN "badge" varchar DEFAULT 'Recognition';
  ALTER TABLE "payload"."home_achievements" ADD COLUMN "emblem" varchar DEFAULT '/vectors/mlrit-logo-colorful.svg';
  ALTER TABLE "payload"."home_achievements" ADD COLUMN "emblem_label" varchar DEFAULT 'MLRIT';
  ALTER TABLE "payload"."_home_achievements_v" ADD COLUMN "version_badge" varchar DEFAULT 'Recognition';
  ALTER TABLE "payload"."_home_achievements_v" ADD COLUMN "version_emblem" varchar DEFAULT '/vectors/mlrit-logo-colorful.svg';
  ALTER TABLE "payload"."_home_achievements_v" ADD COLUMN "version_emblem_label" varchar DEFAULT 'MLRIT';
  ALTER TABLE "payload"."home_programs" ADD COLUMN "badge" varchar DEFAULT 'Programmes';
  ALTER TABLE "payload"."home_programs" ADD COLUMN "ug_tab" varchar DEFAULT 'Undergraduate';
  ALTER TABLE "payload"."home_programs" ADD COLUMN "pg_tab" varchar DEFAULT 'Postgraduate';
  ALTER TABLE "payload"."home_programs" ADD COLUMN "explore_label" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."_home_programs_v" ADD COLUMN "version_badge" varchar DEFAULT 'Programmes';
  ALTER TABLE "payload"."_home_programs_v" ADD COLUMN "version_ug_tab" varchar DEFAULT 'Undergraduate';
  ALTER TABLE "payload"."_home_programs_v" ADD COLUMN "version_pg_tab" varchar DEFAULT 'Postgraduate';
  ALTER TABLE "payload"."_home_programs_v" ADD COLUMN "version_explore_label" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "eyebrow" varchar DEFAULT 'Curriculum · Sports · Life';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "button_label" varchar DEFAULT 'Start Your Application';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "button_href" varchar DEFAULT '/admissions/overview';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "phone_note" varchar DEFAULT 'Admissions · Talk to Us';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "phone_note_mobile" varchar DEFAULT 'Talk to Us';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "phone" varchar DEFAULT '9652226061';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "phone_href" varchar DEFAULT 'tel:+919652226061';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "card_eyebrow" varchar DEFAULT 'Since 2005 — Dundigal, Hyderabad';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "card_title" varchar DEFAULT 'Twenty acres.';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "card_text" varchar DEFAULT 'Engineered for the next generation.';
  ALTER TABLE "payload"."home_why_mlrit" ADD COLUMN "card_caption" varchar DEFAULT 'KMR Education Trust';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_eyebrow" varchar DEFAULT 'Curriculum · Sports · Life';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_button_label" varchar DEFAULT 'Start Your Application';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_button_href" varchar DEFAULT '/admissions/overview';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_phone_note" varchar DEFAULT 'Admissions · Talk to Us';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_phone_note_mobile" varchar DEFAULT 'Talk to Us';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_phone" varchar DEFAULT '9652226061';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_phone_href" varchar DEFAULT 'tel:+919652226061';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_card_eyebrow" varchar DEFAULT 'Since 2005 — Dundigal, Hyderabad';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_card_title" varchar DEFAULT 'Twenty acres.';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_card_text" varchar DEFAULT 'Engineered for the next generation.';
  ALTER TABLE "payload"."_home_why_mlrit_v" ADD COLUMN "version_card_caption" varchar DEFAULT 'KMR Education Trust';
  ALTER TABLE "payload"."home_events" ADD COLUMN "signature" varchar DEFAULT 'Our Clubs';
  ALTER TABLE "payload"."home_events" ADD COLUMN "next_button" varchar DEFAULT 'Watch Next Event';
  ALTER TABLE "payload"."_home_events_v" ADD COLUMN "version_signature" varchar DEFAULT 'Our Clubs';
  ALTER TABLE "payload"."_home_events_v" ADD COLUMN "version_next_button" varchar DEFAULT 'Watch Next Event';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "eyebrow" varchar DEFAULT 'Placements · 2025 / 26';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "heading_lead" varchar DEFAULT 'Why MLRIT';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "heading_accent" varchar DEFAULT 'gets hired.';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "featured_tag" varchar DEFAULT 'Featured · Batch 2026';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "featured_title" varchar DEFAULT 'Highest Package of the Year';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "featured_company" varchar DEFAULT 'Microsoft';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "featured_note" varchar DEFAULT 'Awarded to **Sai Loukhya Chundi** and **Kakumanu Sailatha** — the two CSE engineers now interning at Microsoft on ₹1.25 L / month stipends.';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "button_label" varchar DEFAULT 'Explore All Placements';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "button_href" varchar DEFAULT '/placements/overview';
  ALTER TABLE "payload"."home_placements" ADD COLUMN "partners_title" varchar DEFAULT 'Global Hiring Partners';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_eyebrow" varchar DEFAULT 'Placements · 2025 / 26';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Why MLRIT';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_heading_accent" varchar DEFAULT 'gets hired.';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_featured_tag" varchar DEFAULT 'Featured · Batch 2026';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_featured_title" varchar DEFAULT 'Highest Package of the Year';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_featured_company" varchar DEFAULT 'Microsoft';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_featured_note" varchar DEFAULT 'Awarded to **Sai Loukhya Chundi** and **Kakumanu Sailatha** — the two CSE engineers now interning at Microsoft on ₹1.25 L / month stipends.';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_button_label" varchar DEFAULT 'Explore All Placements';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_button_href" varchar DEFAULT '/placements/overview';
  ALTER TABLE "payload"."_home_placements_v" ADD COLUMN "version_partners_title" varchar DEFAULT 'Global Hiring Partners';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "seasons_eyebrow" varchar DEFAULT 'Year on Year';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "seasons_heading" varchar DEFAULT 'Placement';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "seasons_heading_italic" varchar DEFAULT 'seasons.';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "seasons_intro" varchar DEFAULT 'Expand any year to view the full company breakdown.';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "year_column" varchar DEFAULT 'Year';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "offers_column" varchar DEFAULT 'Job Offers';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "companies_column" varchar DEFAULT 'Companies';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "highest_column" varchar DEFAULT 'Highest Package';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "company_column" varchar DEFAULT 'Company';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "role_column" varchar DEFAULT 'Role';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "package_column" varchar DEFAULT 'Package';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "selected_column" varchar DEFAULT 'Selected';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "provisional_badge" varchar DEFAULT 'provisional';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "top_badge" varchar DEFAULT 'top';
  ALTER TABLE "payload"."placements_statistics" ADD COLUMN "in_progress_text" varchar DEFAULT 'In progress';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_seasons_eyebrow" varchar DEFAULT 'Year on Year';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_seasons_heading" varchar DEFAULT 'Placement';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_seasons_heading_italic" varchar DEFAULT 'seasons.';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_seasons_intro" varchar DEFAULT 'Expand any year to view the full company breakdown.';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_year_column" varchar DEFAULT 'Year';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_offers_column" varchar DEFAULT 'Job Offers';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_companies_column" varchar DEFAULT 'Companies';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_highest_column" varchar DEFAULT 'Highest Package';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_company_column" varchar DEFAULT 'Company';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_role_column" varchar DEFAULT 'Role';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_package_column" varchar DEFAULT 'Package';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_selected_column" varchar DEFAULT 'Selected';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_provisional_badge" varchar DEFAULT 'provisional';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_top_badge" varchar DEFAULT 'top';
  ALTER TABLE "payload"."_placements_statistics_v" ADD COLUMN "version_in_progress_text" varchar DEFAULT 'In progress';
  ALTER TABLE "payload"."placements_mous" ADD COLUMN "side_nav_label" varchar DEFAULT 'MoUs & Partnerships';
  ALTER TABLE "payload"."placements_mous" ADD COLUMN "package_prefix" varchar DEFAULT 'Package ·';
  ALTER TABLE "payload"."_placements_mous_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'MoUs & Partnerships';
  ALTER TABLE "payload"."_placements_mous_v" ADD COLUMN "version_package_prefix" varchar DEFAULT 'Package ·';
  ALTER TABLE "payload"."placements_support" ADD COLUMN "side_nav_label" varchar DEFAULT 'Contact T&P';
  ALTER TABLE "payload"."placements_support" ADD COLUMN "email_button_link" varchar DEFAULT 'mailto:placements@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."placements_support" ADD COLUMN "call_button_link" varchar DEFAULT 'tel:+919849991299';
  ALTER TABLE "payload"."_placements_support_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'Contact T&P';
  ALTER TABLE "payload"."_placements_support_v" ADD COLUMN "version_email_button_link" varchar DEFAULT 'mailto:placements@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_placements_support_v" ADD COLUMN "version_call_button_link" varchar DEFAULT 'tel:+919849991299';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "eyebrow" varchar DEFAULT 'Our Recruiters';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "heading" varchar DEFAULT 'Top Hiring';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "heading_italic" varchar DEFAULT 'Partners.';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "intro" varchar DEFAULT 'Leading organisations across IT, product, consulting, and core engineering sectors recruit regularly from MLRIT.';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "mou_eyebrow" varchar DEFAULT 'Industry Partnerships';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "mou_heading" varchar DEFAULT 'MoUs and';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "mou_heading_italic" varchar DEFAULT 'Centres of Excellence.';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "mou_intro" varchar DEFAULT 'Formal partnerships and Centres of Excellence with leading industry organisations — providing students with advanced domain training and direct placement pathways.';
  ALTER TABLE "payload"."placements_recruiters" ADD COLUMN "mou_package_prefix" varchar DEFAULT 'Pkg ·';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_eyebrow" varchar DEFAULT 'Our Recruiters';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_heading" varchar DEFAULT 'Top Hiring';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_heading_italic" varchar DEFAULT 'Partners.';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_intro" varchar DEFAULT 'Leading organisations across IT, product, consulting, and core engineering sectors recruit regularly from MLRIT.';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_mou_eyebrow" varchar DEFAULT 'Industry Partnerships';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_mou_heading" varchar DEFAULT 'MoUs and';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_mou_heading_italic" varchar DEFAULT 'Centres of Excellence.';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_mou_intro" varchar DEFAULT 'Formal partnerships and Centres of Excellence with leading industry organisations — providing students with advanced domain training and direct placement pathways.';
  ALTER TABLE "payload"."_placements_recruiters_v" ADD COLUMN "version_mou_package_prefix" varchar DEFAULT 'Pkg ·';
  ALTER TABLE "payload"."iqac_aqar" ADD COLUMN "card_label" varchar DEFAULT 'AQAR';
  ALTER TABLE "payload"."iqac_aqar" ADD COLUMN "help_text" varchar DEFAULT 'For reports not available for download, please contact the IQAC office at';
  ALTER TABLE "payload"."iqac_aqar" ADD COLUMN "help_call_text" varchar DEFAULT 'or call';
  ALTER TABLE "payload"."iqac_aqar" ADD COLUMN "help_phone" varchar DEFAULT '+91 96522 26061';
  ALTER TABLE "payload"."_iqac_aqar_v" ADD COLUMN "version_card_label" varchar DEFAULT 'AQAR';
  ALTER TABLE "payload"."_iqac_aqar_v" ADD COLUMN "version_help_text" varchar DEFAULT 'For reports not available for download, please contact the IQAC office at';
  ALTER TABLE "payload"."_iqac_aqar_v" ADD COLUMN "version_help_call_text" varchar DEFAULT 'or call';
  ALTER TABLE "payload"."_iqac_aqar_v" ADD COLUMN "version_help_phone" varchar DEFAULT '+91 96522 26061';
  ALTER TABLE "payload"."iqac_best_practices" ADD COLUMN "heading" varchar DEFAULT 'Best Practices';
  ALTER TABLE "payload"."iqac_best_practices" ADD COLUMN "number_label" varchar DEFAULT 'Best Practice';
  ALTER TABLE "payload"."_iqac_best_practices_v" ADD COLUMN "version_heading" varchar DEFAULT 'Best Practices';
  ALTER TABLE "payload"."_iqac_best_practices_v" ADD COLUMN "version_number_label" varchar DEFAULT 'Best Practice';
  ALTER TABLE "payload"."iqac_functions" ADD COLUMN "methodology_name" varchar DEFAULT 'Plan–Do–Check–Act (PDCA)';
  ALTER TABLE "payload"."iqac_functions" ADD COLUMN "nav_process_flow" varchar DEFAULT 'Process Flow';
  ALTER TABLE "payload"."_iqac_functions_v" ADD COLUMN "version_methodology_name" varchar DEFAULT 'Plan–Do–Check–Act (PDCA)';
  ALTER TABLE "payload"."_iqac_functions_v" ADD COLUMN "version_nav_process_flow" varchar DEFAULT 'Process Flow';
  ALTER TABLE "payload"."iqac_objectives" ADD COLUMN "policy_body" varchar DEFAULT 'MLR Institute of Technology (Autonomous) is committed to providing quality technical education by fostering an environment of academic excellence, innovation, research, ethical values, inclusiveness, and continuous improvement. The Internal Quality Assurance Cell (IQAC) serves as the institutional catalyst in implementing and sustaining quality assurance systems that align with national standards and global best practices.';
  ALTER TABLE "payload"."iqac_objectives" ADD COLUMN "nav_goals" varchar DEFAULT 'Strategic Goals';
  ALTER TABLE "payload"."_iqac_objectives_v" ADD COLUMN "version_policy_body" varchar DEFAULT 'MLR Institute of Technology (Autonomous) is committed to providing quality technical education by fostering an environment of academic excellence, innovation, research, ethical values, inclusiveness, and continuous improvement. The Internal Quality Assurance Cell (IQAC) serves as the institutional catalyst in implementing and sustaining quality assurance systems that align with national standards and global best practices.';
  ALTER TABLE "payload"."_iqac_objectives_v" ADD COLUMN "version_nav_goals" varchar DEFAULT 'Strategic Goals';
  ALTER TABLE "payload"."iqac_overview" ADD COLUMN "overview_heading" varchar DEFAULT 'Overview';
  ALTER TABLE "payload"."iqac_overview" ADD COLUMN "overview_body" varchar DEFAULT 'The Internal Quality Assurance Cell (IQAC) of MLR Institute of Technology serves as the Institute''s principal mechanism for sustaining and enhancing the quality of its academic and administrative functions. IQAC works in close coordination with the Director, Principal, Deans, Heads of Departments and the Controller of Examinations to plan, monitor and review institutional processes through a systematic cycle of planning, implementation, review and improvement. IQAC promotes outcome-based education, collects structured feedback from students, alumni, employers and parents, conducts academic and administrative audits, and coordinates accreditation and ranking submissions such as AQAR, NBA and NIRF. Through these efforts, quality remains integral to teaching, research, governance and student support as the Institute continues to grow.';
  ALTER TABLE "payload"."iqac_overview" ADD COLUMN "quality_policy_heading" varchar DEFAULT 'Quality Policy';
  ALTER TABLE "payload"."iqac_overview" ADD COLUMN "quality_policy_body" varchar DEFAULT 'MLR Institute of Technology is committed to providing outcome-based, student-centric education and to the continuous improvement of its academic, research and administrative processes. This commitment is upheld through systematic planning, stakeholder feedback, periodic audits and data-driven reviews, in compliance with statutory and accreditation requirements. Quality is regarded as a shared responsibility of all faculty, staff and students, with the objective of developing graduates who combine technical competence, innovative thinking and human values to serve society.';
  ALTER TABLE "payload"."iqac_overview" ADD COLUMN "functions_heading" varchar DEFAULT 'Functions';
  ALTER TABLE "payload"."_iqac_overview_v" ADD COLUMN "version_overview_heading" varchar DEFAULT 'Overview';
  ALTER TABLE "payload"."_iqac_overview_v" ADD COLUMN "version_overview_body" varchar DEFAULT 'The Internal Quality Assurance Cell (IQAC) of MLR Institute of Technology serves as the Institute''s principal mechanism for sustaining and enhancing the quality of its academic and administrative functions. IQAC works in close coordination with the Director, Principal, Deans, Heads of Departments and the Controller of Examinations to plan, monitor and review institutional processes through a systematic cycle of planning, implementation, review and improvement. IQAC promotes outcome-based education, collects structured feedback from students, alumni, employers and parents, conducts academic and administrative audits, and coordinates accreditation and ranking submissions such as AQAR, NBA and NIRF. Through these efforts, quality remains integral to teaching, research, governance and student support as the Institute continues to grow.';
  ALTER TABLE "payload"."_iqac_overview_v" ADD COLUMN "version_quality_policy_heading" varchar DEFAULT 'Quality Policy';
  ALTER TABLE "payload"."_iqac_overview_v" ADD COLUMN "version_quality_policy_body" varchar DEFAULT 'MLR Institute of Technology is committed to providing outcome-based, student-centric education and to the continuous improvement of its academic, research and administrative processes. This commitment is upheld through systematic planning, stakeholder feedback, periodic audits and data-driven reviews, in compliance with statutory and accreditation requirements. Quality is regarded as a shared responsibility of all faculty, staff and students, with the objective of developing graduates who combine technical competence, innovative thinking and human values to serve society.';
  ALTER TABLE "payload"."_iqac_overview_v" ADD COLUMN "version_functions_heading" varchar DEFAULT 'Functions';
  ALTER TABLE "payload"."iqac_initiatives" ADD COLUMN "nav_initiatives" varchar DEFAULT 'Major Initiatives';
  ALTER TABLE "payload"."_iqac_initiatives_v" ADD COLUMN "version_nav_initiatives" varchar DEFAULT 'Major Initiatives';
  ALTER TABLE "payload"."iqac_support" ADD COLUMN "toll_free_note" varchar DEFAULT '(Toll Free)';
  ALTER TABLE "payload"."iqac_support" ADD COLUMN "office_email" varchar DEFAULT 'iqac@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_iqac_support_v" ADD COLUMN "version_toll_free_note" varchar DEFAULT '(Toll Free)';
  ALTER TABLE "payload"."_iqac_support_v" ADD COLUMN "version_office_email" varchar DEFAULT 'iqac@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."iqac_reports" ADD COLUMN "heading" varchar DEFAULT 'Reports';
  ALTER TABLE "payload"."iqac_reports" ADD COLUMN "coming_soon" varchar DEFAULT 'Coming soon';
  ALTER TABLE "payload"."_iqac_reports_v" ADD COLUMN "version_heading" varchar DEFAULT 'Reports';
  ALTER TABLE "payload"."_iqac_reports_v" ADD COLUMN "version_coming_soon" varchar DEFAULT 'Coming soon';
  ALTER TABLE "payload"."iqac_feedback" ADD COLUMN "heading" varchar DEFAULT 'Feedback & SSS';
  ALTER TABLE "payload"."iqac_feedback" ADD COLUMN "coming_soon" varchar DEFAULT 'Coming soon';
  ALTER TABLE "payload"."_iqac_feedback_v" ADD COLUMN "version_heading" varchar DEFAULT 'Feedback & SSS';
  ALTER TABLE "payload"."_iqac_feedback_v" ADD COLUMN "version_coming_soon" varchar DEFAULT 'Coming soon';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "heading" varchar DEFAULT 'Contact Us';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "person_name" varchar DEFAULT 'Dr. A Vivek Anand';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "designation" varchar DEFAULT 'Dean – IQAC';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "phone_label" varchar DEFAULT 'Phone Number';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "phone" varchar DEFAULT '+91 8056432427';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "email_label" varchar DEFAULT 'E Mail';
  ALTER TABLE "payload"."iqac_contact" ADD COLUMN "email" varchar DEFAULT 'deaniqac@mlrit.ac.in';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_heading" varchar DEFAULT 'Contact Us';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_person_name" varchar DEFAULT 'Dr. A Vivek Anand';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_designation" varchar DEFAULT 'Dean – IQAC';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_phone_label" varchar DEFAULT 'Phone Number';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_phone" varchar DEFAULT '+91 8056432427';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_email_label" varchar DEFAULT 'E Mail';
  ALTER TABLE "payload"."_iqac_contact_v" ADD COLUMN "version_email" varchar DEFAULT 'deaniqac@mlrit.ac.in';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "about_accent" varchar DEFAULT 'NBA';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "about_body1" varchar DEFAULT 'The National Board of Accreditation (NBA) is an autonomous body that evaluates the quality of technical programmes in India. NBA accreditation signifies that a programme meets the defined standards of quality in terms of curriculum, infrastructure, faculty, and outcomes.';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "about_body2" varchar DEFAULT 'MLRIT holds NBA accreditation for multiple engineering programmes under the Tier-1 framework — affirming the institution''s commitment to outcome-based education (OBE) and continuous quality improvement.';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "programmes_accent" varchar DEFAULT 'programmes';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "dcp_heading" varchar DEFAULT 'DCP';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "dcp_accent" varchar DEFAULT 'Reports';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "dcp_lede" varchar DEFAULT 'Departmental Compliance Profile (DCP) documents for each NBA-accredited programme at MLRIT.';
  ALTER TABLE "payload"."iqac_nba" ADD COLUMN "dcp_cycle_label" varchar DEFAULT 'DCP —';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_about_accent" varchar DEFAULT 'NBA';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_about_body1" varchar DEFAULT 'The National Board of Accreditation (NBA) is an autonomous body that evaluates the quality of technical programmes in India. NBA accreditation signifies that a programme meets the defined standards of quality in terms of curriculum, infrastructure, faculty, and outcomes.';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_about_body2" varchar DEFAULT 'MLRIT holds NBA accreditation for multiple engineering programmes under the Tier-1 framework — affirming the institution''s commitment to outcome-based education (OBE) and continuous quality improvement.';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_programmes_accent" varchar DEFAULT 'programmes';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_dcp_heading" varchar DEFAULT 'DCP';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_dcp_accent" varchar DEFAULT 'Reports';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_dcp_lede" varchar DEFAULT 'Departmental Compliance Profile (DCP) documents for each NBA-accredited programme at MLRIT.';
  ALTER TABLE "payload"."_iqac_nba_v" ADD COLUMN "version_dcp_cycle_label" varchar DEFAULT 'DCP —';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "side_label" varchar DEFAULT 'Annual Reports';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "heading_lead" varchar DEFAULT 'Year-wise';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "request_label" varchar DEFAULT 'Request from COE →';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "request_external" varchar DEFAULT 'Request Report ↗';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "note_intro" varchar DEFAULT 'Annual examination reports are available on request from the COE office. Contact';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "note_middle" varchar DEFAULT 'or visit the';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_annual_reports" ADD COLUMN "note_end" varchar DEFAULT 'page.';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Annual Reports';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Year-wise';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_request_label" varchar DEFAULT 'Request from COE →';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_request_external" varchar DEFAULT 'Request Report ↗';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'Annual examination reports are available on request from the COE office. Contact';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_note_middle" varchar DEFAULT 'or visit the';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_annual_reports_v" ADD COLUMN "version_note_end" varchar DEFAULT 'page.';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "side_label" varchar DEFAULT 'Certificates';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "heading_lead" varchar DEFAULT 'Download the';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "intro_text" varchar DEFAULT 'A single application form covers all certificate types. Select the certificate(s) you need, complete the form and submit it to the COE office in person or by email.';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "form_pdf" varchar DEFAULT '/examinations/apply-for-certificates.pdf';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "note_intro" varchar DEFAULT 'Submit your completed application at the COE office (Administrative Block) or email it to';
  ALTER TABLE "payload"."examinations_certificates" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Certificates';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Download the';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_intro_text" varchar DEFAULT 'A single application form covers all certificate types. Select the certificate(s) you need, complete the form and submit it to the COE office in person or by email.';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_form_pdf" varchar DEFAULT '/examinations/apply-for-certificates.pdf';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'Submit your completed application at the COE office (Administrative Block) or email it to';
  ALTER TABLE "payload"."_examinations_certificates_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "side_label" varchar DEFAULT 'Circulars';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "count_unit" varchar DEFAULT 'Circulars';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "note_intro" varchar DEFAULT 'For queries about a specific circular, contact the COE office at';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "note_middle" varchar DEFAULT 'or visit the';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "note_end" varchar DEFAULT 'page.';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_circulars" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Circulars';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_count_unit" varchar DEFAULT 'Circulars';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'For queries about a specific circular, contact the COE office at';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_note_middle" varchar DEFAULT 'or visit the';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_note_end" varchar DEFAULT 'page.';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_circulars_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "side_label" varchar DEFAULT 'Citizen Charter';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "heading_lead" varchar DEFAULT 'What you can';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "charter_pdf" varchar DEFAULT '/examinations/citizen-charter.pdf';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "escalate_intro" varchar DEFAULT 'If a service is not delivered within the committed timeline, students may escalate by writing to';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "escalate_outro" varchar DEFAULT 'with their application reference. The COE office will acknowledge within 2 working days and resolve within 10 working days of acknowledgement.';
  ALTER TABLE "payload"."examinations_citizen_charter" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Citizen Charter';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'What you can';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_charter_pdf" varchar DEFAULT '/examinations/citizen-charter.pdf';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_escalate_intro" varchar DEFAULT 'If a service is not delivered within the committed timeline, students may escalate by writing to';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_escalate_outro" varchar DEFAULT 'with their application reference. The COE office will acknowledge within 2 working days and resolve within 10 working days of acknowledgement.';
  ALTER TABLE "payload"."_examinations_citizen_charter_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "side_label" varchar DEFAULT 'COE';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "framework_lead" varchar DEFAULT 'OBE-driven';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "intro_text" varchar DEFAULT 'As a UGC-autonomous institution since 2015, MLRIT designs and administers its own examination regulations, grading norms and academic policies — fully aligned with Outcome-Based Education (OBE) and the National Education Policy 2020.';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "functions_lead" varchar DEFAULT 'What the';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "function_label" varchar DEFAULT 'Function';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "milestones_lead" varchar DEFAULT 'Regulatory';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "profile_pdf" varchar DEFAULT '/examinations/coe-profile.pdf';
  ALTER TABLE "payload"."examinations_coe" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_side_label" varchar DEFAULT 'COE';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_framework_lead" varchar DEFAULT 'OBE-driven';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_intro_text" varchar DEFAULT 'As a UGC-autonomous institution since 2015, MLRIT designs and administers its own examination regulations, grading norms and academic policies — fully aligned with Outcome-Based Education (OBE) and the National Education Policy 2020.';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_functions_lead" varchar DEFAULT 'What the';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_function_label" varchar DEFAULT 'Function';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_milestones_lead" varchar DEFAULT 'Regulatory';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_profile_pdf" varchar DEFAULT '/examinations/coe-profile.pdf';
  ALTER TABLE "payload"."_examinations_coe_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_contact" ADD COLUMN "side_label" varchar DEFAULT 'Contact Us';
  ALTER TABLE "payload"."examinations_contact" ADD COLUMN "toll_free_note" varchar DEFAULT '(Toll Free)';
  ALTER TABLE "payload"."examinations_contact" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_contact" ADD COLUMN "portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."_examinations_contact_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Contact Us';
  ALTER TABLE "payload"."_examinations_contact_v" ADD COLUMN "version_toll_free_note" varchar DEFAULT '(Toll Free)';
  ALTER TABLE "payload"."_examinations_contact_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_contact_v" ADD COLUMN "version_portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."site_footer" ADD COLUMN "useful_title" varchar DEFAULT 'Useful Links';
  ALTER TABLE "payload"."site_footer" ADD COLUMN "back_to_top" varchar DEFAULT 'Back to top';
  ALTER TABLE "payload"."site_footer" ADD COLUMN "cookies_label" varchar DEFAULT 'Cookie policy';
  ALTER TABLE "payload"."site_footer" ADD COLUMN "cookies_href" varchar DEFAULT '/cookies';
  ALTER TABLE "payload"."_site_footer_v" ADD COLUMN "version_useful_title" varchar DEFAULT 'Useful Links';
  ALTER TABLE "payload"."_site_footer_v" ADD COLUMN "version_back_to_top" varchar DEFAULT 'Back to top';
  ALTER TABLE "payload"."_site_footer_v" ADD COLUMN "version_cookies_label" varchar DEFAULT 'Cookie policy';
  ALTER TABLE "payload"."_site_footer_v" ADD COLUMN "version_cookies_href" varchar DEFAULT '/cookies';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "founded_lead" varchar DEFAULT 'MLR Institute of Technology was founded in 2005 by';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "founded_middle" varchar DEFAULT 'and his family under the';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "growth_lead" varchar DEFAULT 'Starting with a handful of branches on a 38-acre campus at Dundigal, the institution has grown steadily into one of the region''s most trusted engineering colleges. Two decades on, MLRIT holds';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "growth_middle" varchar DEFAULT 'from the UGC,';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "alumni_lead" varchar DEFAULT 'Over 7,000 alumni now work across India and the world — in software, aerospace, finance, research and public service — each carrying forward the founding promise of';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "legacy_link" varchar DEFAULT '/about/legacy';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "timeline_link" varchar DEFAULT '/about/timeline';
  ALTER TABLE "payload"."about_overview" ADD COLUMN "pillars_heading" varchar DEFAULT 'Six pillars of';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_founded_lead" varchar DEFAULT 'MLR Institute of Technology was founded in 2005 by';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_founded_middle" varchar DEFAULT 'and his family under the';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_growth_lead" varchar DEFAULT 'Starting with a handful of branches on a 38-acre campus at Dundigal, the institution has grown steadily into one of the region''s most trusted engineering colleges. Two decades on, MLRIT holds';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_growth_middle" varchar DEFAULT 'from the UGC,';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_alumni_lead" varchar DEFAULT 'Over 7,000 alumni now work across India and the world — in software, aerospace, finance, research and public service — each carrying forward the founding promise of';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_legacy_link" varchar DEFAULT '/about/legacy';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_timeline_link" varchar DEFAULT '/about/timeline';
  ALTER TABLE "payload"."_about_overview_v" ADD COLUMN "version_pillars_heading" varchar DEFAULT 'Six pillars of';
  ALTER TABLE "payload"."about_rankings_awards" ADD COLUMN "awards_heading" varchar DEFAULT 'Awards &';
  ALTER TABLE "payload"."_about_rankings_awards_v" ADD COLUMN "version_awards_heading" varchar DEFAULT 'Awards &';
  ALTER TABLE "payload"."site_cookies" ADD COLUMN "duration_label" varchar DEFAULT 'Lasts:';
  ALTER TABLE "payload"."site_cookies" ADD COLUMN "kind_label" varchar DEFAULT 'Type:';
  ALTER TABLE "payload"."_site_cookies_v" ADD COLUMN "version_duration_label" varchar DEFAULT 'Lasts:';
  ALTER TABLE "payload"."_site_cookies_v" ADD COLUMN "version_kind_label" varchar DEFAULT 'Type:';
  ALTER TABLE "payload"."about_timeline" ADD COLUMN "eyebrow" varchar DEFAULT 'Milestones';
  ALTER TABLE "payload"."about_timeline" ADD COLUMN "title_lead" varchar DEFAULT 'Two decades,';
  ALTER TABLE "payload"."about_timeline" ADD COLUMN "title_accent" varchar DEFAULT 'in eight moments.';
  ALTER TABLE "payload"."about_timeline" ADD COLUMN "scroll_hint" varchar DEFAULT 'Scroll';
  ALTER TABLE "payload"."_about_timeline_v" ADD COLUMN "version_eyebrow" varchar DEFAULT 'Milestones';
  ALTER TABLE "payload"."_about_timeline_v" ADD COLUMN "version_title_lead" varchar DEFAULT 'Two decades,';
  ALTER TABLE "payload"."_about_timeline_v" ADD COLUMN "version_title_accent" varchar DEFAULT 'in eight moments.';
  ALTER TABLE "payload"."_about_timeline_v" ADD COLUMN "version_scroll_hint" varchar DEFAULT 'Scroll';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "hero_text" varchar DEFAULT 'Direct admissions under Management Quota (B-Category) for B.Tech programmes at MLRIT. Seats are limited — secure yours early.';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "contact_admissions_link" varchar DEFAULT '/admissions/support';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "view_fee_structure_link" varchar DEFAULT '/admissions/fees';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "image" varchar DEFAULT '/admissions/b-category.jpeg';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "image_alt" varchar DEFAULT 'B-Category Admissions — MLRIT';
  ALTER TABLE "payload"."admissions_b_category" ADD COLUMN "get_in_touch_link" varchar DEFAULT '/admissions/support';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_hero_text" varchar DEFAULT 'Direct admissions under Management Quota (B-Category) for B.Tech programmes at MLRIT. Seats are limited — secure yours early.';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_contact_admissions_link" varchar DEFAULT '/admissions/support';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_view_fee_structure_link" varchar DEFAULT '/admissions/fees';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_image" varchar DEFAULT '/admissions/b-category.jpeg';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_image_alt" varchar DEFAULT 'B-Category Admissions — MLRIT';
  ALTER TABLE "payload"."_admissions_b_category_v" ADD COLUMN "version_get_in_touch_link" varchar DEFAULT '/admissions/support';
  ALTER TABLE "payload"."admissions_fees" ADD COLUMN "how_to_apply_link" varchar DEFAULT '/admissions/how-to-apply';
  ALTER TABLE "payload"."_admissions_fees_v" ADD COLUMN "version_how_to_apply_link" varchar DEFAULT '/admissions/how-to-apply';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "intro_title_second_line" varchar DEFAULT 'for something';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "intro_text" varchar DEFAULT 'Scroll through the five pillars that shape every student''s journey here.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_label" varchar DEFAULT 'Green Campus';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_title" varchar DEFAULT '31';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_title_italic" varchar DEFAULT 'acres';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_title_second_line" varchar DEFAULT 'of open sky.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_text" varchar DEFAULT 'A solar-powered, lush green campus in Dundigal — tree-lined walkways, open sports grounds, and natural ventilation across every building.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_button" varchar DEFAULT 'Explore Life at MLR';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_button_link" varchar DEFAULT '/student-life/discover-mlr';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_image" varchar DEFAULT '/images/campus/entrance.png';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_image_alt" varchar DEFAULT 'MLRIT green campus — wide view of tree-lined grounds and buildings';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "campus_image_caption" varchar DEFAULT 'MLRIT Campus · Dundigal';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_label" varchar DEFAULT 'Placements';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_video" varchar DEFAULT '/videos/placements.mp4';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_title" varchar DEFAULT 'Futures that';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_title_italic" varchar DEFAULT 'begin here.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_text" varchar DEFAULT '21 years of consistent placement success. Highest package: ₹58 LPA from Microsoft. 200+ companies visit campus each year.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_button" varchar DEFAULT 'Discover Placements';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_button_link" varchar DEFAULT '/placements/overview';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_table_title" varchar DEFAULT '2025–26 Batch';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "placements_logos_title" varchar DEFAULT 'Companies that hire from MLRIT';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "safety_label" varchar DEFAULT 'Student Safety & Support';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "safety_title" varchar DEFAULT 'A campus where every student';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "safety_title_italic" varchar DEFAULT 'belongs safely.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_image" varchar DEFAULT '/images/anti-ragging-poster.jpg';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_image_alt" varchar DEFAULT 'MLRIT official Anti-Ragging poster — zero tolerance commitment';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_label" varchar DEFAULT 'Official Institutional Poster';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_title" varchar DEFAULT 'Anti-Ragging Act';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_text" varchar DEFAULT 'Displayed at all MLRIT campus entry points and notice boards. Ragging in any form is a criminal offence under UGC Regulations (2009). MLRIT enforces zero tolerance.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_button" varchar DEFAULT 'Read the Full Anti-Ragging Policy';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "poster_button_link" varchar DEFAULT '/admissions/policies';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_label" varchar DEFAULT 'Innovation & Research';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_title" varchar DEFAULT 'Ideas don''t wait.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_title_italic" varchar DEFAULT 'Neither do we.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_text" varchar DEFAULT 'The Student Technology and Innovation Hub — supported by AIM (Atal Innovation Mission) — provides co-working space, prototyping labs, and mentorship to turn ideas into products.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_image" varchar DEFAULT '/images/facilities/campus/sti-hub-1.jpg';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_image_alt" varchar DEFAULT 'Student Technology and Innovation Hub at MLRIT — co-working and prototyping space';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "innovation_image_caption" varchar DEFAULT 'STI Hub — Atal Innovation Mission supported';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_label" varchar DEFAULT 'Facilities & Amenities';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_title" varchar DEFAULT 'Everything you need,';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_title_italic" varchar DEFAULT 'within walking distance.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_text" varchar DEFAULT 'Library, cafeteria, on-campus hospital, sports complex, ATM, and stationery store — a solar-powered campus designed so students focus on learning, not logistics.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_button" varchar DEFAULT 'View Facilities & Amenities';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "facilities_button_link" varchar DEFAULT '/student-life/facilities';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_label" varchar DEFAULT 'Clubs & Communities';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_title" varchar DEFAULT '17 clubs.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_title_italic" varchar DEFAULT 'One community.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_text" varchar DEFAULT 'Technical clubs, cultural societies, NSS, NCC, and inter-collegiate competitions — every student finds their people here.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_list_title" varchar DEFAULT 'Active clubs & societies';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_button" varchar DEFAULT 'Explore Clubs & Societies';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "clubs_button_link" varchar DEFAULT '/campus/clubs';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "closing_label" varchar DEFAULT 'Admissions Open';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "closing_title" varchar DEFAULT 'Your four years start';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "closing_title_italic" varchar DEFAULT 'here.';
  ALTER TABLE "payload"."admissions_why_mlrit" ADD COLUMN "closing_text" varchar DEFAULT 'A campus that places 81% of its graduates, keeps them safe, and gives them space to grow — in every direction.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_intro_title_second_line" varchar DEFAULT 'for something';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_intro_text" varchar DEFAULT 'Scroll through the five pillars that shape every student''s journey here.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_label" varchar DEFAULT 'Green Campus';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_title" varchar DEFAULT '31';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_title_italic" varchar DEFAULT 'acres';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_title_second_line" varchar DEFAULT 'of open sky.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_text" varchar DEFAULT 'A solar-powered, lush green campus in Dundigal — tree-lined walkways, open sports grounds, and natural ventilation across every building.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_button" varchar DEFAULT 'Explore Life at MLR';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_button_link" varchar DEFAULT '/student-life/discover-mlr';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_image" varchar DEFAULT '/images/campus/entrance.png';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_image_alt" varchar DEFAULT 'MLRIT green campus — wide view of tree-lined grounds and buildings';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_campus_image_caption" varchar DEFAULT 'MLRIT Campus · Dundigal';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_label" varchar DEFAULT 'Placements';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_video" varchar DEFAULT '/videos/placements.mp4';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_title" varchar DEFAULT 'Futures that';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_title_italic" varchar DEFAULT 'begin here.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_text" varchar DEFAULT '21 years of consistent placement success. Highest package: ₹58 LPA from Microsoft. 200+ companies visit campus each year.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_button" varchar DEFAULT 'Discover Placements';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_button_link" varchar DEFAULT '/placements/overview';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_table_title" varchar DEFAULT '2025–26 Batch';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_placements_logos_title" varchar DEFAULT 'Companies that hire from MLRIT';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_safety_label" varchar DEFAULT 'Student Safety & Support';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_safety_title" varchar DEFAULT 'A campus where every student';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_safety_title_italic" varchar DEFAULT 'belongs safely.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_image" varchar DEFAULT '/images/anti-ragging-poster.jpg';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_image_alt" varchar DEFAULT 'MLRIT official Anti-Ragging poster — zero tolerance commitment';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_label" varchar DEFAULT 'Official Institutional Poster';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_title" varchar DEFAULT 'Anti-Ragging Act';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_text" varchar DEFAULT 'Displayed at all MLRIT campus entry points and notice boards. Ragging in any form is a criminal offence under UGC Regulations (2009). MLRIT enforces zero tolerance.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_button" varchar DEFAULT 'Read the Full Anti-Ragging Policy';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_poster_button_link" varchar DEFAULT '/admissions/policies';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_label" varchar DEFAULT 'Innovation & Research';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_title" varchar DEFAULT 'Ideas don''t wait.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_title_italic" varchar DEFAULT 'Neither do we.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_text" varchar DEFAULT 'The Student Technology and Innovation Hub — supported by AIM (Atal Innovation Mission) — provides co-working space, prototyping labs, and mentorship to turn ideas into products.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_image" varchar DEFAULT '/images/facilities/campus/sti-hub-1.jpg';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_image_alt" varchar DEFAULT 'Student Technology and Innovation Hub at MLRIT — co-working and prototyping space';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_innovation_image_caption" varchar DEFAULT 'STI Hub — Atal Innovation Mission supported';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_label" varchar DEFAULT 'Facilities & Amenities';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_title" varchar DEFAULT 'Everything you need,';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_title_italic" varchar DEFAULT 'within walking distance.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_text" varchar DEFAULT 'Library, cafeteria, on-campus hospital, sports complex, ATM, and stationery store — a solar-powered campus designed so students focus on learning, not logistics.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_button" varchar DEFAULT 'View Facilities & Amenities';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_facilities_button_link" varchar DEFAULT '/student-life/facilities';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_label" varchar DEFAULT 'Clubs & Communities';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_title" varchar DEFAULT '17 clubs.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_title_italic" varchar DEFAULT 'One community.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_text" varchar DEFAULT 'Technical clubs, cultural societies, NSS, NCC, and inter-collegiate competitions — every student finds their people here.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_list_title" varchar DEFAULT 'Active clubs & societies';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_button" varchar DEFAULT 'Explore Clubs & Societies';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_clubs_button_link" varchar DEFAULT '/campus/clubs';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_closing_label" varchar DEFAULT 'Admissions Open';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_closing_title" varchar DEFAULT 'Your four years start';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_closing_title_italic" varchar DEFAULT 'here.';
  ALTER TABLE "payload"."_admissions_why_mlrit_v" ADD COLUMN "version_closing_text" varchar DEFAULT 'A campus that places 81% of its graduates, keeps them safe, and gives them space to grow — in every direction.';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "logo" varchar DEFAULT '/legacy/mlrit-logo-450.png';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "ticker_label" varchar DEFAULT 'Latest';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_section" varchar DEFAULT 'Cover Story · Campus';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_title" varchar DEFAULT '21st Annual Day at MLRIT — Trishna 2K26 brings the institution together';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_summary" varchar DEFAULT 'From founders'' speeches to student awards, the day stitched two decades of the institute''s story into one evening — and reset what the next decade should look like.';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_byline" varchar DEFAULT 'By Campus Desk • 14 Mar 2026 • 8 min read';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_image" varchar DEFAULT 'https://mlrit.ac.in/wp-content/uploads/2026/04/annual-day2.jpeg';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "lead_link" varchar DEFAULT 'https://mlrit.ac.in/21st-annual-day-celebrations/news/';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "live_status" varchar DEFAULT 'Auto-updated';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "live_empty_status" varchar DEFAULT 'Warming up';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "live_empty_text" varchar DEFAULT 'No live items yet — the scraper hasn''t run, or the news service isn''t reachable.';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "recent_heading" varchar DEFAULT 'Recent Stories';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "issue_heading" varchar DEFAULT 'More From This Issue';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "photo_heading" varchar DEFAULT 'Photo Essay';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "archive_heading" varchar DEFAULT 'From The Archives';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "newsletters_heading" varchar DEFAULT 'Newsletters';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "newsletters_note" varchar DEFAULT 'PDF EDITIONS';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "newsletter_kicker" varchar DEFAULT 'MLRIT NEWSLETTER';
  ALTER TABLE "payload"."chronicles_overview" ADD COLUMN "newsletter_button" varchar DEFAULT 'Download PDF ↓';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_logo" varchar DEFAULT '/legacy/mlrit-logo-450.png';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_ticker_label" varchar DEFAULT 'Latest';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_section" varchar DEFAULT 'Cover Story · Campus';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_title" varchar DEFAULT '21st Annual Day at MLRIT — Trishna 2K26 brings the institution together';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_summary" varchar DEFAULT 'From founders'' speeches to student awards, the day stitched two decades of the institute''s story into one evening — and reset what the next decade should look like.';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_byline" varchar DEFAULT 'By Campus Desk • 14 Mar 2026 • 8 min read';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_image" varchar DEFAULT 'https://mlrit.ac.in/wp-content/uploads/2026/04/annual-day2.jpeg';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_lead_link" varchar DEFAULT 'https://mlrit.ac.in/21st-annual-day-celebrations/news/';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_live_status" varchar DEFAULT 'Auto-updated';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_live_empty_status" varchar DEFAULT 'Warming up';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_live_empty_text" varchar DEFAULT 'No live items yet — the scraper hasn''t run, or the news service isn''t reachable.';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_recent_heading" varchar DEFAULT 'Recent Stories';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_issue_heading" varchar DEFAULT 'More From This Issue';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_photo_heading" varchar DEFAULT 'Photo Essay';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_archive_heading" varchar DEFAULT 'From The Archives';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_newsletters_heading" varchar DEFAULT 'Newsletters';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_newsletters_note" varchar DEFAULT 'PDF EDITIONS';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_newsletter_kicker" varchar DEFAULT 'MLRIT NEWSLETTER';
  ALTER TABLE "payload"."_chronicles_overview_v" ADD COLUMN "version_newsletter_button" varchar DEFAULT 'Download PDF ↓';
  ALTER TABLE "payload"."departments_pg" ADD COLUMN "m_tech_italic" varchar DEFAULT 'specialisations';
  ALTER TABLE "payload"."departments_pg" ADD COLUMN "mba_heading" varchar DEFAULT 'MBA';
  ALTER TABLE "payload"."departments_pg" ADD COLUMN "mba_italic" varchar DEFAULT '(Management)';
  ALTER TABLE "payload"."departments_pg" ADD COLUMN "mba_button_link" varchar DEFAULT '/departments/mba';
  ALTER TABLE "payload"."_departments_pg_v" ADD COLUMN "version_m_tech_italic" varchar DEFAULT 'specialisations';
  ALTER TABLE "payload"."_departments_pg_v" ADD COLUMN "version_mba_heading" varchar DEFAULT 'MBA';
  ALTER TABLE "payload"."_departments_pg_v" ADD COLUMN "version_mba_italic" varchar DEFAULT '(Management)';
  ALTER TABLE "payload"."_departments_pg_v" ADD COLUMN "version_mba_button_link" varchar DEFAULT '/departments/mba';
  ALTER TABLE "payload"."departments_ug" ADD COLUMN "engineering_italic" varchar DEFAULT 'branches';
  ALTER TABLE "payload"."_departments_ug_v" ADD COLUMN "version_engineering_italic" varchar DEFAULT 'branches';
  ALTER TABLE "payload"."examinations_downloads" ADD COLUMN "side_label" varchar DEFAULT 'Downloads';
  ALTER TABLE "payload"."examinations_downloads" ADD COLUMN "forms_lead" varchar DEFAULT 'Application';
  ALTER TABLE "payload"."examinations_downloads" ADD COLUMN "policy_eyebrow" varchar DEFAULT 'Policy & Instructions';
  ALTER TABLE "payload"."examinations_downloads" ADD COLUMN "policy_lead" varchar DEFAULT 'Policy';
  ALTER TABLE "payload"."examinations_downloads" ADD COLUMN "calendars_lead" varchar DEFAULT 'Year-wise';
  ALTER TABLE "payload"."_examinations_downloads_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Downloads';
  ALTER TABLE "payload"."_examinations_downloads_v" ADD COLUMN "version_forms_lead" varchar DEFAULT 'Application';
  ALTER TABLE "payload"."_examinations_downloads_v" ADD COLUMN "version_policy_eyebrow" varchar DEFAULT 'Policy & Instructions';
  ALTER TABLE "payload"."_examinations_downloads_v" ADD COLUMN "version_policy_lead" varchar DEFAULT 'Policy';
  ALTER TABLE "payload"."_examinations_downloads_v" ADD COLUMN "version_calendars_lead" varchar DEFAULT 'Year-wise';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "side_label" varchar DEFAULT 'Fee & Results';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "steps_lead" varchar DEFAULT 'Fee payment in';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "results_lead" varchar DEFAULT 'Checking your';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "results_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."examinations_fee_results" ADD COLUMN "contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Fee & Results';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_steps_lead" varchar DEFAULT 'Fee payment in';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_results_lead" varchar DEFAULT 'Checking your';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_results_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."_examinations_fee_results_v" ADD COLUMN "version_contact_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "side_label" varchar DEFAULT 'Notifications';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "count_unit" varchar DEFAULT 'Notifications';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "heading_lead" varchar DEFAULT 'COE';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "note_intro" varchar DEFAULT 'For direct enquiries regarding a specific notification, email the COE office at';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "note_middle" varchar DEFAULT 'or call';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "phone" varchar DEFAULT '91009 63025';
  ALTER TABLE "payload"."examinations_notifications" ADD COLUMN "phone_link" varchar DEFAULT 'tel:+919100963025';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Notifications';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_count_unit" varchar DEFAULT 'Notifications';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'COE';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'For direct enquiries regarding a specific notification, email the COE office at';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_note_middle" varchar DEFAULT 'or call';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_phone" varchar DEFAULT '91009 63025';
  ALTER TABLE "payload"."_examinations_notifications_v" ADD COLUMN "version_phone_link" varchar DEFAULT 'tel:+919100963025';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "side_label" varchar DEFAULT 'PYQs';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "btech_heading" varchar DEFAULT 'B.Tech';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "pg_heading" varchar DEFAULT 'M.Tech & MBA';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "set_singular" varchar DEFAULT 'set';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "set_plural" varchar DEFAULT 'sets';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "file_note" varchar DEFAULT '.rar archive';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "note_intro" varchar DEFAULT 'Files are hosted on the';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "note_extractor" varchar DEFAULT '. You need a RAR extractor such as';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "winrar_link" varchar DEFAULT 'https://www.win-rar.com/';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "note_or" varchar DEFAULT 'or';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "seven_zip_link" varchar DEFAULT 'https://www.7-zip.org/';
  ALTER TABLE "payload"."examinations_pyqs" ADD COLUMN "note_end" varchar DEFAULT 'to open the downloaded archives.';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_side_label" varchar DEFAULT 'PYQs';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_btech_heading" varchar DEFAULT 'B.Tech';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_pg_heading" varchar DEFAULT 'M.Tech & MBA';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_set_singular" varchar DEFAULT 'set';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_set_plural" varchar DEFAULT 'sets';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_file_note" varchar DEFAULT '.rar archive';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'Files are hosted on the';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_note_extractor" varchar DEFAULT '. You need a RAR extractor such as';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_winrar_link" varchar DEFAULT 'https://www.win-rar.com/';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_note_or" varchar DEFAULT 'or';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_seven_zip_link" varchar DEFAULT 'https://www.7-zip.org/';
  ALTER TABLE "payload"."_examinations_pyqs_v" ADD COLUMN "version_note_end" varchar DEFAULT 'to open the downloaded archives.';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "side_label" varchar DEFAULT 'Regulations';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "view_label" varchar DEFAULT 'View';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "download_label" varchar DEFAULT 'Download';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "note_intro" varchar DEFAULT 'For the institutional examination policy covering conduct, malpractice, re-evaluation and grievance procedures, download the';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "policy_pdf" varchar DEFAULT '/examinations/exam-policy.pdf';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "note_middle" varchar DEFAULT '. For any regulation-related queries, visit';
  ALTER TABLE "payload"."examinations_regulations" ADD COLUMN "support_link" varchar DEFAULT '/examinations/support';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Regulations';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_view_label" varchar DEFAULT 'View';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_download_label" varchar DEFAULT 'Download';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'For the institutional examination policy covering conduct, malpractice, re-evaluation and grievance procedures, download the';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_policy_pdf" varchar DEFAULT '/examinations/exam-policy.pdf';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_note_middle" varchar DEFAULT '. For any regulation-related queries, visit';
  ALTER TABLE "payload"."_examinations_regulations_v" ADD COLUMN "version_support_link" varchar DEFAULT '/examinations/support';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "side_label" varchar DEFAULT 'Student Verifications';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "form_pdf" varchar DEFAULT '/examinations/student-verification.pdf';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "submit_text" varchar DEFAULT 'Submit the completed form in person at the COE office (Administrative Block) or send it by email to';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "wes_note" varchar DEFAULT 'For WES or international credential evaluations, contact the COE office directly — additional supporting documents may be required. See the';
  ALTER TABLE "payload"."examinations_student_verifications" ADD COLUMN "office_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Student Verifications';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_form_pdf" varchar DEFAULT '/examinations/student-verification.pdf';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_submit_text" varchar DEFAULT 'Submit the completed form in person at the COE office (Administrative Block) or send it by email to';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_email_link" varchar DEFAULT 'mailto:coe@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_wes_note" varchar DEFAULT 'For WES or international credential evaluations, contact the COE office directly — additional supporting documents may be required. See the';
  ALTER TABLE "payload"."_examinations_student_verifications_v" ADD COLUMN "version_office_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "side_label" varchar DEFAULT 'Timetable (External)';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "tab_internal" varchar DEFAULT 'Internal (CIE)';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "internal_link" varchar DEFAULT '/examinations/timetable/internal';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "tab_external" varchar DEFAULT 'External (SEE)';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "external_link" varchar DEFAULT '/examinations/timetable/external';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "count_lead" varchar DEFAULT 'Semester End Examinations';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "count_unit" varchar DEFAULT 'Timetables';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "heading_lead" varchar DEFAULT 'SEE';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "note_intro" varchar DEFAULT 'For fee notifications and result announcements related to these examinations, see';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "circulars_link" varchar DEFAULT '/examinations/circulars';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "note_middle" varchar DEFAULT 'or contact the';
  ALTER TABLE "payload"."examinations_timetable_external" ADD COLUMN "coe_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Timetable (External)';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_tab_internal" varchar DEFAULT 'Internal (CIE)';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_internal_link" varchar DEFAULT '/examinations/timetable/internal';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_tab_external" varchar DEFAULT 'External (SEE)';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_external_link" varchar DEFAULT '/examinations/timetable/external';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_count_lead" varchar DEFAULT 'Semester End Examinations';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_count_unit" varchar DEFAULT 'Timetables';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'SEE';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'For fee notifications and result announcements related to these examinations, see';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_circulars_link" varchar DEFAULT '/examinations/circulars';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_note_middle" varchar DEFAULT 'or contact the';
  ALTER TABLE "payload"."_examinations_timetable_external_v" ADD COLUMN "version_coe_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "side_label" varchar DEFAULT 'Timetable (Internal)';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "tab_internal" varchar DEFAULT 'Internal (CIE)';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "internal_link" varchar DEFAULT '/examinations/timetable/internal';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "tab_external" varchar DEFAULT 'External (SEE)';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "external_link" varchar DEFAULT '/examinations/timetable/external';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "count_lead" varchar DEFAULT 'Continuous Internal Evaluation';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "count_unit" varchar DEFAULT 'Timetables';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "heading_lead" varchar DEFAULT 'CIE';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "note_intro" varchar DEFAULT 'For CIE-related queries, contact your department''s academic coordinator or the';
  ALTER TABLE "payload"."examinations_timetable_internal" ADD COLUMN "coe_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Timetable (Internal)';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_tab_internal" varchar DEFAULT 'Internal (CIE)';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_internal_link" varchar DEFAULT '/examinations/timetable/internal';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_tab_external" varchar DEFAULT 'External (SEE)';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_external_link" varchar DEFAULT '/examinations/timetable/external';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_count_lead" varchar DEFAULT 'Continuous Internal Evaluation';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_count_unit" varchar DEFAULT 'Timetables';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'CIE';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_note_intro" varchar DEFAULT 'For CIE-related queries, contact your department''s academic coordinator or the';
  ALTER TABLE "payload"."_examinations_timetable_internal_v" ADD COLUMN "version_coe_link" varchar DEFAULT '/examinations/contact';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "heading" varchar DEFAULT 'IQAC Composition';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "intro" varchar DEFAULT 'The IQAC of MLR Institute of Technology comprises representatives from institutional leadership, management, faculty, administration, alumni, industry and the wider community. This combination of internal and external perspectives ensures balanced quality planning and consistent implementation across all departments.';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "serial_column" varchar DEFAULT 'S.No';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "name_column" varchar DEFAULT 'Name';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "designation_column" varchar DEFAULT 'Designation';
  ALTER TABLE "payload"."iqac_composition" ADD COLUMN "role_column" varchar DEFAULT 'Role in IQAC';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_heading" varchar DEFAULT 'IQAC Composition';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_intro" varchar DEFAULT 'The IQAC of MLR Institute of Technology comprises representatives from institutional leadership, management, faculty, administration, alumni, industry and the wider community. This combination of internal and external perspectives ensures balanced quality planning and consistent implementation across all departments.';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_serial_column" varchar DEFAULT 'S.No';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_name_column" varchar DEFAULT 'Name';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_designation_column" varchar DEFAULT 'Designation';
  ALTER TABLE "payload"."_iqac_composition_v" ADD COLUMN "version_role_column" varchar DEFAULT 'Role in IQAC';
  ALTER TABLE "payload"."iqac_naac" ADD COLUMN "heading_accent" varchar DEFAULT 'snapshot';
  ALTER TABLE "payload"."iqac_naac" ADD COLUMN "nav_documents" varchar DEFAULT 'Documents';
  ALTER TABLE "payload"."_iqac_naac_v" ADD COLUMN "version_heading_accent" varchar DEFAULT 'snapshot';
  ALTER TABLE "payload"."_iqac_naac_v" ADD COLUMN "version_nav_documents" varchar DEFAULT 'Documents';
  ALTER TABLE "payload"."placements_global_certification" ADD COLUMN "side_nav_label" varchar DEFAULT 'Global Certifications';
  ALTER TABLE "payload"."_placements_global_certification_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'Global Certifications';
  ALTER TABLE "payload"."placements_industry_readiness" ADD COLUMN "side_nav_label" varchar DEFAULT 'Industry Readiness';
  ALTER TABLE "payload"."_placements_industry_readiness_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'Industry Readiness';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "side_nav_label" varchar DEFAULT 'Overview';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "heading_lead" varchar DEFAULT 'Where careers';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "drop_cap" varchar DEFAULT 'M';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "intro_text" varchar DEFAULT 'MLR Institute of Technology, in its journey of 21 years, has become a locus yielding academic excellence — consistently achieving 81% and above placements every year in various reputed MNCs across the globe. The Training & Placement Cell transforms an amateur engineering student into a self-motivated professional with versatile domain expertise and multi-tasking abilities, ensuring every graduate is career-ready for the demands of modern industry.';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "metric_word" varchar DEFAULT 'Metric';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "reasons_heading" varchar DEFAULT 'What sets our';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "reasons_intro" varchar DEFAULT 'Six qualities the T&P Cell has built into the college for over two decades.';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "reason_word" varchar DEFAULT 'Reason';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "explore_heading" varchar DEFAULT 'Six ways to know';
  ALTER TABLE "payload"."placements_overview" ADD COLUMN "explore_word" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'Overview';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Where careers';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_drop_cap" varchar DEFAULT 'M';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_intro_text" varchar DEFAULT 'MLR Institute of Technology, in its journey of 21 years, has become a locus yielding academic excellence — consistently achieving 81% and above placements every year in various reputed MNCs across the globe. The Training & Placement Cell transforms an amateur engineering student into a self-motivated professional with versatile domain expertise and multi-tasking abilities, ensuring every graduate is career-ready for the demands of modern industry.';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_metric_word" varchar DEFAULT 'Metric';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_reasons_heading" varchar DEFAULT 'What sets our';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_reasons_intro" varchar DEFAULT 'Six qualities the T&P Cell has built into the college for over two decades.';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_reason_word" varchar DEFAULT 'Reason';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_explore_heading" varchar DEFAULT 'Six ways to know';
  ALTER TABLE "payload"."_placements_overview_v" ADD COLUMN "version_explore_word" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."research_downloads" ADD COLUMN "download_label" varchar DEFAULT 'Download PDF ↓';
  ALTER TABLE "payload"."research_downloads" ADD COLUMN "request_label" varchar DEFAULT 'Request →';
  ALTER TABLE "payload"."_research_downloads_v" ADD COLUMN "version_download_label" varchar DEFAULT 'Download PDF ↓';
  ALTER TABLE "payload"."_research_downloads_v" ADD COLUMN "version_request_label" varchar DEFAULT 'Request →';
  ALTER TABLE "payload"."research_support" ADD COLUMN "office_email" varchar DEFAULT 'research@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."research_support" ADD COLUMN "nav_label" varchar DEFAULT 'Support';
  ALTER TABLE "payload"."_research_support_v" ADD COLUMN "version_office_email" varchar DEFAULT 'research@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_research_support_v" ADD COLUMN "version_nav_label" varchar DEFAULT 'Support';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "hero_image" varchar DEFAULT '/images/campus/life-at-mlr-overview-bg.jpg';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "person_image" varchar DEFAULT '/images/student-life/hero-person.png';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "person_alt" varchar DEFAULT 'MLRIT Chairman';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "hero_quote" varchar DEFAULT 'Where everything falls right in place with time and people';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "welcome_joiner" varchar DEFAULT 'at';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "engagements_image" varchar DEFAULT '/images/campus/campus-life-collage.png';
  ALTER TABLE "payload"."student_life_overview" ADD COLUMN "engagements_alt" varchar DEFAULT 'Students celebrating on campus — classroom, canteen, and sports';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_hero_image" varchar DEFAULT '/images/campus/life-at-mlr-overview-bg.jpg';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_person_image" varchar DEFAULT '/images/student-life/hero-person.png';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_person_alt" varchar DEFAULT 'MLRIT Chairman';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_hero_quote" varchar DEFAULT 'Where everything falls right in place with time and people';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_welcome_joiner" varchar DEFAULT 'at';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_engagements_image" varchar DEFAULT '/images/campus/campus-life-collage.png';
  ALTER TABLE "payload"."_student_life_overview_v" ADD COLUMN "version_engagements_alt" varchar DEFAULT 'Students celebrating on campus — classroom, canteen, and sports';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "hero_background_word" varchar DEFAULT 'ADMISSIONS';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "hero_title" varchar DEFAULT 'You''re more than a score.';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "hero_title_italic" varchar DEFAULT 'We are more than a college.';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "why_mlrit_link" varchar DEFAULT '/admissions/why-mlrit';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "b_category_link" varchar DEFAULT '/admissions/b-category';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "steps_image" varchar DEFAULT '/images/admin/admin-block.jpg';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "steps_image_alt" varchar DEFAULT 'MLRIT Administrative Office corridor';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "step_word" varchar DEFAULT 'Step';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "step_of_word" varchar DEFAULT 'of';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "check_details_link" varchar DEFAULT '/admissions/how-to-apply';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "b_cat_details_link" varchar DEFAULT '/admissions/b-category';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "values_eyebrow" varchar DEFAULT 'Our Foundation';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "values_title" varchar DEFAULT 'Values that guide';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "values_title_italic" varchar DEFAULT 'every decision.';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "values_text" varchar DEFAULT 'These aren''t just words on a wall — they shape how we teach, hire and welcome every student.';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "values_photo_alt" varchar DEFAULT 'MLRIT student';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "view_fee_structure_link" varchar DEFAULT '/admissions/fees';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "explore_scholarships_link" varchar DEFAULT '/admissions/scholarships';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "fees_image" varchar DEFAULT '/images/about/milestone-2025.jpg';
  ALTER TABLE "payload"."admissions_overview" ADD COLUMN "fees_image_alt" varchar DEFAULT 'MLRIT students';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_hero_background_word" varchar DEFAULT 'ADMISSIONS';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_hero_title" varchar DEFAULT 'You''re more than a score.';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_hero_title_italic" varchar DEFAULT 'We are more than a college.';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_why_mlrit_link" varchar DEFAULT '/admissions/why-mlrit';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_b_category_link" varchar DEFAULT '/admissions/b-category';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_steps_image" varchar DEFAULT '/images/admin/admin-block.jpg';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_steps_image_alt" varchar DEFAULT 'MLRIT Administrative Office corridor';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_step_word" varchar DEFAULT 'Step';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_step_of_word" varchar DEFAULT 'of';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_check_details_link" varchar DEFAULT '/admissions/how-to-apply';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_b_cat_details_link" varchar DEFAULT '/admissions/b-category';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_values_eyebrow" varchar DEFAULT 'Our Foundation';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_values_title" varchar DEFAULT 'Values that guide';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_values_title_italic" varchar DEFAULT 'every decision.';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_values_text" varchar DEFAULT 'These aren''t just words on a wall — they shape how we teach, hire and welcome every student.';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_values_photo_alt" varchar DEFAULT 'MLRIT student';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_view_fee_structure_link" varchar DEFAULT '/admissions/fees';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_explore_scholarships_link" varchar DEFAULT '/admissions/scholarships';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_fees_image" varchar DEFAULT '/images/about/milestone-2025.jpg';
  ALTER TABLE "payload"."_admissions_overview_v" ADD COLUMN "version_fees_image_alt" varchar DEFAULT 'MLRIT students';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_text" varchar DEFAULT 'Official TS EAMCET closing ranks for MLRIT — Convener quota seats (AY 2024–25).';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_card_title" varchar DEFAULT 'TS EAMCET Cutoff Ranks 2024–25';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_card_text" varchar DEFAULT 'Official MLRIT branch-wise closing ranks — all categories (OC / BC / SC / ST)';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_button" varchar DEFAULT 'Download PDF';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_pdf" varchar DEFAULT '/admissions/cutoff-2024-25.pdf';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "cutoff_download_name" varchar DEFAULT 'MLRIT-Cutoff-2024-25.pdf';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "b_category_title" varchar DEFAULT 'B-Category (Management Quota) Seats';
  ALTER TABLE "payload"."admissions_counselling" ADD COLUMN "b_category_form" varchar DEFAULT '/admissions/admission-form-2024-25.pdf';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_text" varchar DEFAULT 'Official TS EAMCET closing ranks for MLRIT — Convener quota seats (AY 2024–25).';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_card_title" varchar DEFAULT 'TS EAMCET Cutoff Ranks 2024–25';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_card_text" varchar DEFAULT 'Official MLRIT branch-wise closing ranks — all categories (OC / BC / SC / ST)';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_button" varchar DEFAULT 'Download PDF';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_pdf" varchar DEFAULT '/admissions/cutoff-2024-25.pdf';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_cutoff_download_name" varchar DEFAULT 'MLRIT-Cutoff-2024-25.pdf';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_b_category_title" varchar DEFAULT 'B-Category (Management Quota) Seats';
  ALTER TABLE "payload"."_admissions_counselling_v" ADD COLUMN "version_b_category_form" varchar DEFAULT '/admissions/admission-form-2024-25.pdf';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "result_word" varchar DEFAULT 'result for';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "results_word" varchar DEFAULT 'results for';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "no_results_text" varchar DEFAULT 'No results found for';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "no_results_hint" varchar DEFAULT 'Try a different keyword or contact us below.';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "serial_number_heading" varchar DEFAULT 'S.No';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "no_email_text" varchar DEFAULT 'Not provided';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "no_email_text_mobile" varchar DEFAULT 'Email — Not provided';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "reach_us_text" varchar DEFAULT 'Get in touch or find us on campus — we''re always here to help.';
  ALTER TABLE "payload"."admissions_support" ADD COLUMN "eapcet_code_value" varchar DEFAULT 'MLID';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_result_word" varchar DEFAULT 'result for';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_results_word" varchar DEFAULT 'results for';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_no_results_text" varchar DEFAULT 'No results found for';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_no_results_hint" varchar DEFAULT 'Try a different keyword or contact us below.';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_serial_number_heading" varchar DEFAULT 'S.No';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_no_email_text" varchar DEFAULT 'Not provided';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_no_email_text_mobile" varchar DEFAULT 'Email — Not provided';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_reach_us_text" varchar DEFAULT 'Get in touch or find us on campus — we''re always here to help.';
  ALTER TABLE "payload"."_admissions_support_v" ADD COLUMN "version_eapcet_code_value" varchar DEFAULT 'MLID';
  ALTER TABLE "payload"."admissions_scholarships" ADD COLUMN "side_menu_label" varchar DEFAULT 'Scholarships';
  ALTER TABLE "payload"."admissions_scholarships" ADD COLUMN "eligibility_heading" varchar DEFAULT 'Eligibility';
  ALTER TABLE "payload"."admissions_scholarships" ADD COLUMN "benefit_heading" varchar DEFAULT 'Benefit';
  ALTER TABLE "payload"."admissions_scholarships" ADD COLUMN "how_to_apply_heading" varchar DEFAULT 'How to Apply';
  ALTER TABLE "payload"."admissions_scholarships" ADD COLUMN "epass_portal_link" varchar DEFAULT 'https://telanganaepass.cgg.gov.in';
  ALTER TABLE "payload"."_admissions_scholarships_v" ADD COLUMN "version_side_menu_label" varchar DEFAULT 'Scholarships';
  ALTER TABLE "payload"."_admissions_scholarships_v" ADD COLUMN "version_eligibility_heading" varchar DEFAULT 'Eligibility';
  ALTER TABLE "payload"."_admissions_scholarships_v" ADD COLUMN "version_benefit_heading" varchar DEFAULT 'Benefit';
  ALTER TABLE "payload"."_admissions_scholarships_v" ADD COLUMN "version_how_to_apply_heading" varchar DEFAULT 'How to Apply';
  ALTER TABLE "payload"."_admissions_scholarships_v" ADD COLUMN "version_epass_portal_link" varchar DEFAULT 'https://telanganaepass.cgg.gov.in';
  ALTER TABLE "payload"."admissions_by_degree" ADD COLUMN "seats_word" varchar DEFAULT 'seats';
  ALTER TABLE "payload"."admissions_by_degree" ADD COLUMN "explore_button" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."_admissions_by_degree_v" ADD COLUMN "version_seats_word" varchar DEFAULT 'seats';
  ALTER TABLE "payload"."_admissions_by_degree_v" ADD COLUMN "version_explore_button" varchar DEFAULT 'Explore';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "side_label" varchar DEFAULT 'Syllabus';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "soon_label" varchar DEFAULT 'soon';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "full_syllabus_text" varchar DEFAULT 'Complete programme syllabus';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "download_label" varchar DEFAULT 'Download';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "subject_singular" varchar DEFAULT 'subject';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "subject_plural" varchar DEFAULT 'subjects';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "subjects_hint" varchar DEFAULT '— click any to download the syllabus PDF';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "theory_label" varchar DEFAULT 'Theory';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "lab_label" varchar DEFAULT 'Lab';
  ALTER TABLE "payload"."examinations_syllabus" ADD COLUMN "portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_side_label" varchar DEFAULT 'Syllabus';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_soon_label" varchar DEFAULT 'soon';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_full_syllabus_text" varchar DEFAULT 'Complete programme syllabus';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_download_label" varchar DEFAULT 'Download';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_subject_singular" varchar DEFAULT 'subject';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_subject_plural" varchar DEFAULT 'subjects';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_subjects_hint" varchar DEFAULT '— click any to download the syllabus PDF';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_theory_label" varchar DEFAULT 'Theory';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_lab_label" varchar DEFAULT 'Lab';
  ALTER TABLE "payload"."_examinations_syllabus_v" ADD COLUMN "version_portal_link" varchar DEFAULT 'https://exams.mlrinstitutions.ac.in/';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "side_nav_label" varchar DEFAULT 'Alumni';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "heading_lead" varchar DEFAULT 'Re-';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "intro" varchar DEFAULT 'Remember the late nights before exams, the friendships forged over group projects, the thrill of your first placement call? Re-Member is MLRIT''s invitation to return — as a part of the community that shaped you.';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "intro_second" varchar DEFAULT 'Reconnect with batchmates, mentor current students, attend alumni events, and stay part of an institution that never stopped being your home. Whether you graduated last year or two decades ago, your story is still part of MLRIT''s story.';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "portal_tooltip" varchar DEFAULT 'Alumni portal link pending confirmation';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "contact_button_link" varchar DEFAULT 'mailto:placements@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_eyebrow" varchar DEFAULT 'Global Network';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_heading" varchar DEFAULT 'Alumni Across';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_heading_italic" varchar DEFAULT 'the Globe.';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_intro" varchar DEFAULT 'Our graduates are placed at leading companies worldwide.';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_hint_highlight" varchar DEFAULT 'Click a country';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_hint" varchar DEFAULT 'to see who landed there.';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "globe_watermark" varchar DEFAULT 'MLR';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "mobile_hint" varchar DEFAULT 'Tap a country';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "placement_word" varchar DEFAULT 'placement';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "placements_word" varchar DEFAULT 'placements';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "company_word" varchar DEFAULT 'company';
  ALTER TABLE "payload"."placements_alumni" ADD COLUMN "companies_word" varchar DEFAULT 'companies';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_side_nav_label" varchar DEFAULT 'Alumni';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Re-';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_intro" varchar DEFAULT 'Remember the late nights before exams, the friendships forged over group projects, the thrill of your first placement call? Re-Member is MLRIT''s invitation to return — as a part of the community that shaped you.';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_intro_second" varchar DEFAULT 'Reconnect with batchmates, mentor current students, attend alumni events, and stay part of an institution that never stopped being your home. Whether you graduated last year or two decades ago, your story is still part of MLRIT''s story.';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_portal_tooltip" varchar DEFAULT 'Alumni portal link pending confirmation';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_contact_button_link" varchar DEFAULT 'mailto:placements@mlrinstitutions.ac.in';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_eyebrow" varchar DEFAULT 'Global Network';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_heading" varchar DEFAULT 'Alumni Across';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_heading_italic" varchar DEFAULT 'the Globe.';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_intro" varchar DEFAULT 'Our graduates are placed at leading companies worldwide.';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_hint_highlight" varchar DEFAULT 'Click a country';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_hint" varchar DEFAULT 'to see who landed there.';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_globe_watermark" varchar DEFAULT 'MLR';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_mobile_hint" varchar DEFAULT 'Tap a country';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_placement_word" varchar DEFAULT 'placement';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_placements_word" varchar DEFAULT 'placements';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_company_word" varchar DEFAULT 'company';
  ALTER TABLE "payload"."_placements_alumni_v" ADD COLUMN "version_companies_word" varchar DEFAULT 'companies';
  ALTER TABLE "payload"."about_internal_governance" ADD COLUMN "heading_lead" varchar DEFAULT 'Director &';
  ALTER TABLE "payload"."about_internal_governance" ADD COLUMN "play_label" varchar DEFAULT 'Play Message';
  ALTER TABLE "payload"."_about_internal_governance_v" ADD COLUMN "version_heading_lead" varchar DEFAULT 'Director &';
  ALTER TABLE "payload"."_about_internal_governance_v" ADD COLUMN "version_play_label" varchar DEFAULT 'Play Message';
  ALTER TABLE "payload"."site_faculty_profile" ADD COLUMN "hero_eyebrow" varchar DEFAULT 'Faculty';
  ALTER TABLE "payload"."site_faculty_profile" ADD COLUMN "experience_years" varchar DEFAULT '{years} years';
  ALTER TABLE "payload"."site_faculty_profile" ADD COLUMN "orcid" varchar DEFAULT 'ORCID';
  ALTER TABLE "payload"."site_faculty_profile" ADD COLUMN "back_link" varchar DEFAULT '{department} Department';
  ALTER TABLE "payload"."_site_faculty_profile_v" ADD COLUMN "version_hero_eyebrow" varchar DEFAULT 'Faculty';
  ALTER TABLE "payload"."_site_faculty_profile_v" ADD COLUMN "version_experience_years" varchar DEFAULT '{years} years';
  ALTER TABLE "payload"."_site_faculty_profile_v" ADD COLUMN "version_orcid" varchar DEFAULT 'ORCID';
  ALTER TABLE "payload"."_site_faculty_profile_v" ADD COLUMN "version_back_link" varchar DEFAULT '{department} Department';
  ALTER TABLE "payload"."site_research_profile" ADD COLUMN "browse_lead" varchar DEFAULT 'Browse other';
  ALTER TABLE "payload"."_site_research_profile_v" ADD COLUMN "version_browse_lead" varchar DEFAULT 'Browse other';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "hero_eyebrow" varchar DEFAULT '{regulation} · {program}';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "hero_title" varchar DEFAULT 'Full programme';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "hero_italic" varchar DEFAULT 'syllabus.';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "hero_text" varchar DEFAULT 'All eight semesters of the {program} programme under {regulation}. Click any subject to open its syllabus PDF.';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "not_published" varchar DEFAULT 'Subject-wise data for {regulation} hasn''t been published yet.';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "back_link" varchar DEFAULT '← Back to {program}';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "year_semester" varchar DEFAULT 'Year {year} · Semester {semester}';
  ALTER TABLE "payload"."site_syllabus_regulation" ADD COLUMN "semester_title" varchar DEFAULT 'Semester {semester}';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_hero_eyebrow" varchar DEFAULT '{regulation} · {program}';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_hero_title" varchar DEFAULT 'Full programme';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_hero_italic" varchar DEFAULT 'syllabus.';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_hero_text" varchar DEFAULT 'All eight semesters of the {program} programme under {regulation}. Click any subject to open its syllabus PDF.';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_not_published" varchar DEFAULT 'Subject-wise data for {regulation} hasn''t been published yet.';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_back_link" varchar DEFAULT '← Back to {program}';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_year_semester" varchar DEFAULT 'Year {year} · Semester {semester}';
  ALTER TABLE "payload"."_site_syllabus_regulation_v" ADD COLUMN "version_semester_title" varchar DEFAULT 'Semester {semester}';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "hero_eyebrow" varchar DEFAULT '{regulation} · {program}';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "hero_title" varchar DEFAULT 'Year {year} ·';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "hero_italic" varchar DEFAULT 'Sem {semester} Syllabus';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "hero_text" varchar DEFAULT 'Subject-wise syllabus PDFs for the {program} programme under regulation {regulation}. Click any subject to open its syllabus.';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "courses_italic" varchar DEFAULT 'this semester';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "not_published" varchar DEFAULT 'A subject-wise breakdown for {regulation} Semester {semester} isn’t published yet. You can still download the complete syllabus for this regulation.';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "back_link" varchar DEFAULT '← Back to {program} · Academics';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "subject_count" varchar DEFAULT '{count} subjects · click a row to open the syllabus PDF.';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "other_semesters_italic" varchar DEFAULT 'in this regulation';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "other_semesters_text" varchar DEFAULT 'Switch between semesters within {regulation} for the {program} programme.';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "semester_button" varchar DEFAULT 'Sem {semester}';
  ALTER TABLE "payload"."site_syllabus_semester" ADD COLUMN "regulation_button" varchar DEFAULT 'Switch to {regulation}';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_hero_eyebrow" varchar DEFAULT '{regulation} · {program}';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_hero_title" varchar DEFAULT 'Year {year} ·';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_hero_italic" varchar DEFAULT 'Sem {semester} Syllabus';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_hero_text" varchar DEFAULT 'Subject-wise syllabus PDFs for the {program} programme under regulation {regulation}. Click any subject to open its syllabus.';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_courses_italic" varchar DEFAULT 'this semester';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_not_published" varchar DEFAULT 'A subject-wise breakdown for {regulation} Semester {semester} isn’t published yet. You can still download the complete syllabus for this regulation.';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_back_link" varchar DEFAULT '← Back to {program} · Academics';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_subject_count" varchar DEFAULT '{count} subjects · click a row to open the syllabus PDF.';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_other_semesters_italic" varchar DEFAULT 'in this regulation';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_other_semesters_text" varchar DEFAULT 'Switch between semesters within {regulation} for the {program} programme.';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_semester_button" varchar DEFAULT 'Sem {semester}';
  ALTER TABLE "payload"."_site_syllabus_semester_v" ADD COLUMN "version_regulation_button" varchar DEFAULT 'Switch to {regulation}';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "criteria_title" varchar DEFAULT 'Admission Criteria';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "criteria_text" varchar DEFAULT 'Admissions to all undergraduate (B.Tech) programmes are governed by the EAMCET rank secured by the candidate in the respective state (AP/TS) engineering entrance examination. Admissions to M.Tech programmes are based on PGECET or GATE scores. MBA admissions are based on AP/TS ICET rank.';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "reservation_title" varchar DEFAULT 'Reservation Policy';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "reservation_text" varchar DEFAULT 'Seat reservation follows the norms prescribed by the Government of Andhra Pradesh and Telangana respectively, as applicable to private unaided minority/non-minority institutions. Convener quota seats are filled through state counselling; management quota seats are filled by the institution as per AICTE/UGC guidelines.';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "conduct_title" varchar DEFAULT 'Code of Conduct';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "ragging_title" varchar DEFAULT 'Anti-Ragging Policy';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "ragging_text" varchar DEFAULT 'MLRIT has a ZERO TOLERANCE policy towards ragging. Ragging in any form — physical, verbal, psychological or online — is a criminal offence under the UGC Regulations on Curbing the Menace of Ragging (2009).';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "ugc_helpline_number" varchar DEFAULT '1800-180-5522 (Toll Free, 24×7)';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "mlrit_helpline_number" varchar DEFAULT '+91 40 2398 8101';
  ALTER TABLE "payload"."admissions_policies" ADD COLUMN "grievance_title" varchar DEFAULT 'Grievance Redressal';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_criteria_title" varchar DEFAULT 'Admission Criteria';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_criteria_text" varchar DEFAULT 'Admissions to all undergraduate (B.Tech) programmes are governed by the EAMCET rank secured by the candidate in the respective state (AP/TS) engineering entrance examination. Admissions to M.Tech programmes are based on PGECET or GATE scores. MBA admissions are based on AP/TS ICET rank.';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_reservation_title" varchar DEFAULT 'Reservation Policy';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_reservation_text" varchar DEFAULT 'Seat reservation follows the norms prescribed by the Government of Andhra Pradesh and Telangana respectively, as applicable to private unaided minority/non-minority institutions. Convener quota seats are filled through state counselling; management quota seats are filled by the institution as per AICTE/UGC guidelines.';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_conduct_title" varchar DEFAULT 'Code of Conduct';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_ragging_title" varchar DEFAULT 'Anti-Ragging Policy';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_ragging_text" varchar DEFAULT 'MLRIT has a ZERO TOLERANCE policy towards ragging. Ragging in any form — physical, verbal, psychological or online — is a criminal offence under the UGC Regulations on Curbing the Menace of Ragging (2009).';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_ugc_helpline_number" varchar DEFAULT '1800-180-5522 (Toll Free, 24×7)';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_mlrit_helpline_number" varchar DEFAULT '+91 40 2398 8101';
  ALTER TABLE "payload"."_admissions_policies_v" ADD COLUMN "version_grievance_title" varchar DEFAULT 'Grievance Redressal';
  ALTER TABLE "payload"."home_testimonials_social_links" ADD CONSTRAINT "home_testimonials_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_recruiters_names" ADD CONSTRAINT "placements_recruiters_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_recruiters"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_overview_functions" ADD CONSTRAINT "iqac_overview_functions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_feedback_links" ADD CONSTRAINT "iqac_feedback_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_feedback"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_annual_reports_v_version_report_list" ADD CONSTRAINT "_examinations_annual_reports_v_version_report_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_annual_reports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_coe_facts" ADD CONSTRAINT "examinations_coe_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_coe"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_coe_v_version_milestone_list" ADD CONSTRAINT "_examinations_coe_v_version_milestone_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_coe_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_overview_stats" ADD CONSTRAINT "about_overview_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_vision_mission_value_names" ADD CONSTRAINT "about_vision_mission_value_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_vision_mission"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_academics_overview_v_version_framework_cards" ADD CONSTRAINT "_academics_overview_v_version_framework_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_academics_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fees_fee_rows" ADD CONSTRAINT "admissions_fees_fee_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fees_v_version_other_fees" ADD CONSTRAINT "_admissions_fees_v_version_other_fees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_placements_rows" ADD CONSTRAINT "admissions_why_mlrit_placements_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_innovation_gallery" ADD CONSTRAINT "admissions_why_mlrit_innovation_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_clubs_list" ADD CONSTRAINT "admissions_why_mlrit_clubs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_placements_stats" ADD CONSTRAINT "_admissions_why_mlrit_v_version_placements_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_innovation_stats" ADD CONSTRAINT "_admissions_why_mlrit_v_version_innovation_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_clubs_stats" ADD CONSTRAINT "_admissions_why_mlrit_v_version_clubs_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_lead_body" ADD CONSTRAINT "chronicles_overview_lead_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_photo_essay" ADD CONSTRAINT "chronicles_overview_photo_essay_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_brief_items" ADD CONSTRAINT "_chronicles_overview_v_version_brief_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_archive_stories" ADD CONSTRAINT "_chronicles_overview_v_version_archive_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_downloads_policy_list" ADD CONSTRAINT "examinations_downloads_policy_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_fee_results_steps" ADD CONSTRAINT "examinations_fee_results_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_fee_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_pyqs_pg_papers" ADD CONSTRAINT "examinations_pyqs_pg_papers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_pyqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_regulations_v_version_regulation_list" ADD CONSTRAINT "_examinations_regulations_v_version_regulation_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_regulations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_timetable_external_v_version_timetables" ADD CONSTRAINT "_examinations_timetable_external_v_version_timetables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_timetable_external_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_naac_documents" ADD CONSTRAINT "iqac_naac_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_naac"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_global_certification_why_cards" ADD CONSTRAINT "placements_global_certification_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_global_certification"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_industry_readiness_v_version_modules" ADD CONSTRAINT "_placements_industry_readiness_v_version_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_industry_readiness_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_overview_v_version_explore_cards" ADD CONSTRAINT "_placements_overview_v_version_explore_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_overview_v_version_memory_photos" ADD CONSTRAINT "_student_life_overview_v_version_memory_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_overview_values_first_row" ADD CONSTRAINT "admissions_overview_values_first_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_overview_v_version_values_first_row" ADD CONSTRAINT "_admissions_overview_v_version_values_first_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_instructions" ADD CONSTRAINT "admissions_counselling_instructions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_schedules" ADD CONSTRAINT "_admissions_counselling_v_version_schedules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_phone_numbers" ADD CONSTRAINT "_admissions_counselling_v_version_phone_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_support_v_version_faqs" ADD CONSTRAINT "_admissions_support_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_scholarships_v_version_scholarships" ADD CONSTRAINT "_admissions_scholarships_v_version_scholarships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_scholarships_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_syllabus_departments" ADD CONSTRAINT "examinations_syllabus_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_syllabus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_syllabus_v_version_regulations" ADD CONSTRAINT "_examinations_syllabus_v_version_regulations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_syllabus_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_alumni_companies" ADD CONSTRAINT "placements_alumni_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_alumni"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_internal_governance_v_version_leaders" ADD CONSTRAINT "_about_internal_governance_v_version_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_internal_governance_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_policies_criteria_points" ADD CONSTRAINT "admissions_policies_criteria_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_policies_v_version_criteria_points" ADD CONSTRAINT "_admissions_policies_v_version_criteria_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_nav_v_version_tabs" ADD CONSTRAINT "_iqac_nav_v_version_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_financials_documents" ADD CONSTRAINT "about_financials_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_financials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_nss_reports_v_version_documents" ADD CONSTRAINT "_student_life_nss_reports_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_nss_reports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_quick_nav_links" ADD CONSTRAINT "admissions_quick_nav_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_quick_nav_section_links" ADD CONSTRAINT "admissions_quick_nav_section_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_quick_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_overview_hero_v_version_stats" ADD CONSTRAINT "_placements_overview_hero_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_overview_hero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_overview_hero_v_version_recruiters" ADD CONSTRAINT "_placements_overview_hero_v_version_recruiters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_overview_hero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_projects_stats" ADD CONSTRAINT "_research_overview_v_version_projects_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_partners" ADD CONSTRAINT "_research_overview_v_version_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_centres" ADD CONSTRAINT "_research_overview_v_version_centres_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_policies" ADD CONSTRAINT "_research_overview_v_version_policies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_publication_years" ADD CONSTRAINT "_research_overview_v_version_publication_years_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_overview_v_version_office_address" ADD CONSTRAINT "_research_overview_v_version_office_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_areas_departments" ADD CONSTRAINT "research_areas_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_facilities_v_version_labs" ADD CONSTRAINT "_research_facilities_v_version_labs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_facilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_centers_b3_items" ADD CONSTRAINT "research_centers_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_centers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_centers_b6_items" ADD CONSTRAINT "research_centers_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_centers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_centers_b9_items" ADD CONSTRAINT "research_centers_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_centers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_sponsored_projects_b1_items" ADD CONSTRAINT "research_sponsored_projects_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_sponsored_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_sponsored_projects_b4_columns" ADD CONSTRAINT "research_sponsored_projects_b4_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_sponsored_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_sponsored_projects_b4_rows" ADD CONSTRAINT "research_sponsored_projects_b4_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_sponsored_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_sponsored_projects_b7_items" ADD CONSTRAINT "research_sponsored_projects_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_sponsored_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_ipfc_v_version_b1_items" ADD CONSTRAINT "_research_ipfc_v_version_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_ipfc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_ipfc_v_version_b4_items" ADD CONSTRAINT "_research_ipfc_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_ipfc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_ipfc_v_version_b6_items" ADD CONSTRAINT "_research_ipfc_v_version_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_ipfc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_patents_b1_items" ADD CONSTRAINT "research_patents_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_patents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_patents_b3_columns" ADD CONSTRAINT "research_patents_b3_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_patents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_patents_b3_rows" ADD CONSTRAINT "research_patents_b3_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_patents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_patents_b5_items" ADD CONSTRAINT "research_patents_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_patents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_patents_b8_items" ADD CONSTRAINT "research_patents_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_patents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_consultancy_v_version_b2_items" ADD CONSTRAINT "_research_consultancy_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_consultancy_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_consultancy_v_version_b4_items" ADD CONSTRAINT "_research_consultancy_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_consultancy_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_consultancy_v_version_b6_columns" ADD CONSTRAINT "_research_consultancy_v_version_b6_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_consultancy_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_consultancy_v_version_b6_rows" ADD CONSTRAINT "_research_consultancy_v_version_b6_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_consultancy_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_index_stats" ADD CONSTRAINT "clubs_index_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_activities_v_version_activities" ADD CONSTRAINT "_clubs_activities_v_version_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_code_facts" ADD CONSTRAINT "clubs_code_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_code_domains" ADD CONSTRAINT "clubs_code_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_code_collection" ADD CONSTRAINT "clubs_code_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_code_memories" ADD CONSTRAINT "clubs_code_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_about_facts" ADD CONSTRAINT "clubs_cie_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_about_paragraphs" ADD CONSTRAINT "clubs_cie_about_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_vision_blocks" ADD CONSTRAINT "clubs_cie_vision_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_pillars" ADD CONSTRAINT "clubs_cie_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_rooms" ADD CONSTRAINT "clubs_cie_rooms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_events" ADD CONSTRAINT "clubs_cie_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_facilities" ADD CONSTRAINT "clubs_cie_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_stats" ADD CONSTRAINT "clubs_cie_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_values" ADD CONSTRAINT "clubs_cie_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_gallery" ADD CONSTRAINT "clubs_cie_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_emails" ADD CONSTRAINT "clubs_cie_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_cie_socials" ADD CONSTRAINT "clubs_cie_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_cie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_facilities_facilities" ADD CONSTRAINT "student_life_facilities_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_facilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_facilities_photos" ADD CONSTRAINT "student_life_facilities_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_facilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_discover_mlr_locations" ADD CONSTRAINT "student_life_discover_mlr_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_discover_mlr"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_reels_v_version_reels" ADD CONSTRAINT "_departments_reels_v_version_reels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_reels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_intake_intake" ADD CONSTRAINT "departments_intake_intake_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_intake"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_placements_v_version_placement_stats" ADD CONSTRAINT "_departments_placements_v_version_placement_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_placements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_placements_v_version_internship_stats" ADD CONSTRAINT "_departments_placements_v_version_internship_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_placements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_placements_v_version_internships" ADD CONSTRAINT "_departments_placements_v_version_internships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_placements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_placements_v_version_internship_points" ADD CONSTRAINT "_departments_placements_v_version_internship_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_placements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_mous_v_version_mous" ADD CONSTRAINT "_departments_mous_v_version_mous_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_mous_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_labels_obe_items" ADD CONSTRAINT "departments_labels_obe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_labels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_cse_v_version_courses" ADD CONSTRAINT "_syllabus_cse_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_cse_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_cse_v_version_older_courses" ADD CONSTRAINT "_syllabus_cse_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_cse_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_ece_courses" ADD CONSTRAINT "syllabus_ece_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_ece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_ece_older_courses" ADD CONSTRAINT "syllabus_ece_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_ece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_mechanical_v_version_courses" ADD CONSTRAINT "_syllabus_mechanical_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_mechanical_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_mechanical_v_version_older_courses" ADD CONSTRAINT "_syllabus_mechanical_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_mechanical_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_composition_v_version_people" ADD CONSTRAINT "_about_composition_v_version_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_composition_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_menu_menus" ADD CONSTRAINT "site_menu_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_menu_links" ADD CONSTRAINT "site_menu_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_menu_clubs" ADD CONSTRAINT "site_menu_clubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_side_buttons_links" ADD CONSTRAINT "site_side_buttons_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_side_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_side_buttons_sub_popup_links" ADD CONSTRAINT "site_side_buttons_sub_popup_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_side_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b2_items" ADD CONSTRAINT "campus_hostels_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b3_items" ADD CONSTRAINT "campus_hostels_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b4_items" ADD CONSTRAINT "campus_hostels_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b5_columns" ADD CONSTRAINT "campus_hostels_b5_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b5_rows" ADD CONSTRAINT "campus_hostels_b5_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b7_items" ADD CONSTRAINT "campus_hostels_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."campus_hostels_b8_items" ADD CONSTRAINT "campus_hostels_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."campus_hostels"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_testimonials_social_links_order_idx" ON "payload"."home_testimonials_social_links" USING btree ("_order");
  CREATE INDEX "home_testimonials_social_links_parent_id_idx" ON "payload"."home_testimonials_social_links" USING btree ("_parent_id");
  CREATE INDEX "placements_recruiters_names_order_idx" ON "payload"."placements_recruiters_names" USING btree ("_order");
  CREATE INDEX "placements_recruiters_names_parent_id_idx" ON "payload"."placements_recruiters_names" USING btree ("_parent_id");
  CREATE INDEX "iqac_overview_functions_order_idx" ON "payload"."iqac_overview_functions" USING btree ("_order");
  CREATE INDEX "iqac_overview_functions_parent_id_idx" ON "payload"."iqac_overview_functions" USING btree ("_parent_id");
  CREATE INDEX "iqac_feedback_links_order_idx" ON "payload"."iqac_feedback_links" USING btree ("_order");
  CREATE INDEX "iqac_feedback_links_parent_id_idx" ON "payload"."iqac_feedback_links" USING btree ("_parent_id");
  CREATE INDEX "_examinations_annual_reports_v_version_report_list_order_idx" ON "payload"."_examinations_annual_reports_v_version_report_list" USING btree ("_order");
  CREATE INDEX "_examinations_annual_reports_v_version_report_list_parent_id_idx" ON "payload"."_examinations_annual_reports_v_version_report_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_coe_facts_order_idx" ON "payload"."examinations_coe_facts" USING btree ("_order");
  CREATE INDEX "examinations_coe_facts_parent_id_idx" ON "payload"."examinations_coe_facts" USING btree ("_parent_id");
  CREATE INDEX "_examinations_coe_v_version_milestone_list_order_idx" ON "payload"."_examinations_coe_v_version_milestone_list" USING btree ("_order");
  CREATE INDEX "_examinations_coe_v_version_milestone_list_parent_id_idx" ON "payload"."_examinations_coe_v_version_milestone_list" USING btree ("_parent_id");
  CREATE INDEX "about_overview_stats_order_idx" ON "payload"."about_overview_stats" USING btree ("_order");
  CREATE INDEX "about_overview_stats_parent_id_idx" ON "payload"."about_overview_stats" USING btree ("_parent_id");
  CREATE INDEX "about_vision_mission_value_names_order_idx" ON "payload"."about_vision_mission_value_names" USING btree ("_order");
  CREATE INDEX "about_vision_mission_value_names_parent_id_idx" ON "payload"."about_vision_mission_value_names" USING btree ("_parent_id");
  CREATE INDEX "_academics_overview_v_version_framework_cards_order_idx" ON "payload"."_academics_overview_v_version_framework_cards" USING btree ("_order");
  CREATE INDEX "_academics_overview_v_version_framework_cards_parent_id_idx" ON "payload"."_academics_overview_v_version_framework_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_fees_fee_rows_order_idx" ON "payload"."admissions_fees_fee_rows" USING btree ("_order");
  CREATE INDEX "admissions_fees_fee_rows_parent_id_idx" ON "payload"."admissions_fees_fee_rows" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fees_v_version_other_fees_order_idx" ON "payload"."_admissions_fees_v_version_other_fees" USING btree ("_order");
  CREATE INDEX "_admissions_fees_v_version_other_fees_parent_id_idx" ON "payload"."_admissions_fees_v_version_other_fees" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_placements_rows_order_idx" ON "payload"."admissions_why_mlrit_placements_rows" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_placements_rows_parent_id_idx" ON "payload"."admissions_why_mlrit_placements_rows" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_innovation_gallery_order_idx" ON "payload"."admissions_why_mlrit_innovation_gallery" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_innovation_gallery_parent_id_idx" ON "payload"."admissions_why_mlrit_innovation_gallery" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_clubs_list_order_idx" ON "payload"."admissions_why_mlrit_clubs_list" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_clubs_list_parent_id_idx" ON "payload"."admissions_why_mlrit_clubs_list" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_stats_order_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_stats" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_stats_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_stats" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_stats_order_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_stats" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_stats_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_stats" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_stats_order_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_stats" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_stats_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_stats" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_lead_body_order_idx" ON "payload"."chronicles_overview_lead_body" USING btree ("_order");
  CREATE INDEX "chronicles_overview_lead_body_parent_id_idx" ON "payload"."chronicles_overview_lead_body" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_photo_essay_order_idx" ON "payload"."chronicles_overview_photo_essay" USING btree ("_order");
  CREATE INDEX "chronicles_overview_photo_essay_parent_id_idx" ON "payload"."chronicles_overview_photo_essay" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_brief_items_order_idx" ON "payload"."_chronicles_overview_v_version_brief_items" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_brief_items_parent_id_idx" ON "payload"."_chronicles_overview_v_version_brief_items" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_archive_stories_order_idx" ON "payload"."_chronicles_overview_v_version_archive_stories" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_archive_stories_parent_id_idx" ON "payload"."_chronicles_overview_v_version_archive_stories" USING btree ("_parent_id");
  CREATE INDEX "examinations_downloads_policy_list_order_idx" ON "payload"."examinations_downloads_policy_list" USING btree ("_order");
  CREATE INDEX "examinations_downloads_policy_list_parent_id_idx" ON "payload"."examinations_downloads_policy_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_fee_results_steps_order_idx" ON "payload"."examinations_fee_results_steps" USING btree ("_order");
  CREATE INDEX "examinations_fee_results_steps_parent_id_idx" ON "payload"."examinations_fee_results_steps" USING btree ("_parent_id");
  CREATE INDEX "examinations_pyqs_pg_papers_order_idx" ON "payload"."examinations_pyqs_pg_papers" USING btree ("_order");
  CREATE INDEX "examinations_pyqs_pg_papers_parent_id_idx" ON "payload"."examinations_pyqs_pg_papers" USING btree ("_parent_id");
  CREATE INDEX "_examinations_regulations_v_version_regulation_list_order_idx" ON "payload"."_examinations_regulations_v_version_regulation_list" USING btree ("_order");
  CREATE INDEX "_examinations_regulations_v_version_regulation_list_parent_id_idx" ON "payload"."_examinations_regulations_v_version_regulation_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_timetable_external_v_version_timetables_order_idx" ON "payload"."_examinations_timetable_external_v_version_timetables" USING btree ("_order");
  CREATE INDEX "_examinations_timetable_external_v_version_timetables_parent_id_idx" ON "payload"."_examinations_timetable_external_v_version_timetables" USING btree ("_parent_id");
  CREATE INDEX "iqac_naac_documents_order_idx" ON "payload"."iqac_naac_documents" USING btree ("_order");
  CREATE INDEX "iqac_naac_documents_parent_id_idx" ON "payload"."iqac_naac_documents" USING btree ("_parent_id");
  CREATE INDEX "placements_global_certification_why_cards_order_idx" ON "payload"."placements_global_certification_why_cards" USING btree ("_order");
  CREATE INDEX "placements_global_certification_why_cards_parent_id_idx" ON "payload"."placements_global_certification_why_cards" USING btree ("_parent_id");
  CREATE INDEX "_placements_industry_readiness_v_version_modules_order_idx" ON "payload"."_placements_industry_readiness_v_version_modules" USING btree ("_order");
  CREATE INDEX "_placements_industry_readiness_v_version_modules_parent_id_idx" ON "payload"."_placements_industry_readiness_v_version_modules" USING btree ("_parent_id");
  CREATE INDEX "_placements_overview_v_version_explore_cards_order_idx" ON "payload"."_placements_overview_v_version_explore_cards" USING btree ("_order");
  CREATE INDEX "_placements_overview_v_version_explore_cards_parent_id_idx" ON "payload"."_placements_overview_v_version_explore_cards" USING btree ("_parent_id");
  CREATE INDEX "_student_life_overview_v_version_memory_photos_order_idx" ON "payload"."_student_life_overview_v_version_memory_photos" USING btree ("_order");
  CREATE INDEX "_student_life_overview_v_version_memory_photos_parent_id_idx" ON "payload"."_student_life_overview_v_version_memory_photos" USING btree ("_parent_id");
  CREATE INDEX "admissions_overview_values_first_row_order_idx" ON "payload"."admissions_overview_values_first_row" USING btree ("_order");
  CREATE INDEX "admissions_overview_values_first_row_parent_id_idx" ON "payload"."admissions_overview_values_first_row" USING btree ("_parent_id");
  CREATE INDEX "_admissions_overview_v_version_values_first_row_order_idx" ON "payload"."_admissions_overview_v_version_values_first_row" USING btree ("_order");
  CREATE INDEX "_admissions_overview_v_version_values_first_row_parent_id_idx" ON "payload"."_admissions_overview_v_version_values_first_row" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_instructions_order_idx" ON "payload"."admissions_counselling_instructions" USING btree ("_order");
  CREATE INDEX "admissions_counselling_instructions_parent_id_idx" ON "payload"."admissions_counselling_instructions" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_schedules_order_idx" ON "payload"."_admissions_counselling_v_version_schedules" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_schedules_parent_id_idx" ON "payload"."_admissions_counselling_v_version_schedules" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_phone_numbers_order_idx" ON "payload"."_admissions_counselling_v_version_phone_numbers" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_phone_numbers_parent_id_idx" ON "payload"."_admissions_counselling_v_version_phone_numbers" USING btree ("_parent_id");
  CREATE INDEX "_admissions_support_v_version_faqs_order_idx" ON "payload"."_admissions_support_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_admissions_support_v_version_faqs_parent_id_idx" ON "payload"."_admissions_support_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "_admissions_scholarships_v_version_scholarships_order_idx" ON "payload"."_admissions_scholarships_v_version_scholarships" USING btree ("_order");
  CREATE INDEX "_admissions_scholarships_v_version_scholarships_parent_id_idx" ON "payload"."_admissions_scholarships_v_version_scholarships" USING btree ("_parent_id");
  CREATE INDEX "examinations_syllabus_departments_order_idx" ON "payload"."examinations_syllabus_departments" USING btree ("_order");
  CREATE INDEX "examinations_syllabus_departments_parent_id_idx" ON "payload"."examinations_syllabus_departments" USING btree ("_parent_id");
  CREATE INDEX "_examinations_syllabus_v_version_regulations_order_idx" ON "payload"."_examinations_syllabus_v_version_regulations" USING btree ("_order");
  CREATE INDEX "_examinations_syllabus_v_version_regulations_parent_id_idx" ON "payload"."_examinations_syllabus_v_version_regulations" USING btree ("_parent_id");
  CREATE INDEX "placements_alumni_companies_order_idx" ON "payload"."placements_alumni_companies" USING btree ("_order");
  CREATE INDEX "placements_alumni_companies_parent_id_idx" ON "payload"."placements_alumni_companies" USING btree ("_parent_id");
  CREATE INDEX "_about_internal_governance_v_version_leaders_order_idx" ON "payload"."_about_internal_governance_v_version_leaders" USING btree ("_order");
  CREATE INDEX "_about_internal_governance_v_version_leaders_parent_id_idx" ON "payload"."_about_internal_governance_v_version_leaders" USING btree ("_parent_id");
  CREATE INDEX "admissions_policies_criteria_points_order_idx" ON "payload"."admissions_policies_criteria_points" USING btree ("_order");
  CREATE INDEX "admissions_policies_criteria_points_parent_id_idx" ON "payload"."admissions_policies_criteria_points" USING btree ("_parent_id");
  CREATE INDEX "_admissions_policies_v_version_criteria_points_order_idx" ON "payload"."_admissions_policies_v_version_criteria_points" USING btree ("_order");
  CREATE INDEX "_admissions_policies_v_version_criteria_points_parent_id_idx" ON "payload"."_admissions_policies_v_version_criteria_points" USING btree ("_parent_id");
  CREATE INDEX "_iqac_nav_v_version_tabs_order_idx" ON "payload"."_iqac_nav_v_version_tabs" USING btree ("_order");
  CREATE INDEX "_iqac_nav_v_version_tabs_parent_id_idx" ON "payload"."_iqac_nav_v_version_tabs" USING btree ("_parent_id");
  CREATE INDEX "_iqac_nav_v_version_version__status_idx" ON "payload"."_iqac_nav_v" USING btree ("version__status");
  CREATE INDEX "_iqac_nav_v_created_at_idx" ON "payload"."_iqac_nav_v" USING btree ("created_at");
  CREATE INDEX "_iqac_nav_v_updated_at_idx" ON "payload"."_iqac_nav_v" USING btree ("updated_at");
  CREATE INDEX "_iqac_nav_v_latest_idx" ON "payload"."_iqac_nav_v" USING btree ("latest");
  CREATE INDEX "about_financials_documents_order_idx" ON "payload"."about_financials_documents" USING btree ("_order");
  CREATE INDEX "about_financials_documents_parent_id_idx" ON "payload"."about_financials_documents" USING btree ("_parent_id");
  CREATE INDEX "about_financials__status_idx" ON "payload"."about_financials" USING btree ("_status");
  CREATE INDEX "_student_life_nss_reports_v_version_documents_order_idx" ON "payload"."_student_life_nss_reports_v_version_documents" USING btree ("_order");
  CREATE INDEX "_student_life_nss_reports_v_version_documents_parent_id_idx" ON "payload"."_student_life_nss_reports_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_student_life_nss_reports_v_version_version__status_idx" ON "payload"."_student_life_nss_reports_v" USING btree ("version__status");
  CREATE INDEX "_student_life_nss_reports_v_created_at_idx" ON "payload"."_student_life_nss_reports_v" USING btree ("created_at");
  CREATE INDEX "_student_life_nss_reports_v_updated_at_idx" ON "payload"."_student_life_nss_reports_v" USING btree ("updated_at");
  CREATE INDEX "_student_life_nss_reports_v_latest_idx" ON "payload"."_student_life_nss_reports_v" USING btree ("latest");
  CREATE INDEX "admissions_quick_nav_links_order_idx" ON "payload"."admissions_quick_nav_links" USING btree ("_order");
  CREATE INDEX "admissions_quick_nav_links_parent_id_idx" ON "payload"."admissions_quick_nav_links" USING btree ("_parent_id");
  CREATE INDEX "admissions_quick_nav_section_links_order_idx" ON "payload"."admissions_quick_nav_section_links" USING btree ("_order");
  CREATE INDEX "admissions_quick_nav_section_links_parent_id_idx" ON "payload"."admissions_quick_nav_section_links" USING btree ("_parent_id");
  CREATE INDEX "admissions_quick_nav__status_idx" ON "payload"."admissions_quick_nav" USING btree ("_status");
  CREATE INDEX "_placements_overview_hero_v_version_stats_order_idx" ON "payload"."_placements_overview_hero_v_version_stats" USING btree ("_order");
  CREATE INDEX "_placements_overview_hero_v_version_stats_parent_id_idx" ON "payload"."_placements_overview_hero_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_placements_overview_hero_v_version_recruiters_order_idx" ON "payload"."_placements_overview_hero_v_version_recruiters" USING btree ("_order");
  CREATE INDEX "_placements_overview_hero_v_version_recruiters_parent_id_idx" ON "payload"."_placements_overview_hero_v_version_recruiters" USING btree ("_parent_id");
  CREATE INDEX "_placements_overview_hero_v_version_version__status_idx" ON "payload"."_placements_overview_hero_v" USING btree ("version__status");
  CREATE INDEX "_placements_overview_hero_v_created_at_idx" ON "payload"."_placements_overview_hero_v" USING btree ("created_at");
  CREATE INDEX "_placements_overview_hero_v_updated_at_idx" ON "payload"."_placements_overview_hero_v" USING btree ("updated_at");
  CREATE INDEX "_placements_overview_hero_v_latest_idx" ON "payload"."_placements_overview_hero_v" USING btree ("latest");
  CREATE INDEX "_research_overview_v_version_projects_stats_order_idx" ON "payload"."_research_overview_v_version_projects_stats" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_projects_stats_parent_id_idx" ON "payload"."_research_overview_v_version_projects_stats" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_partners_order_idx" ON "payload"."_research_overview_v_version_partners" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_partners_parent_id_idx" ON "payload"."_research_overview_v_version_partners" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_centres_order_idx" ON "payload"."_research_overview_v_version_centres" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_centres_parent_id_idx" ON "payload"."_research_overview_v_version_centres" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_policies_order_idx" ON "payload"."_research_overview_v_version_policies" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_policies_parent_id_idx" ON "payload"."_research_overview_v_version_policies" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_publication_years_order_idx" ON "payload"."_research_overview_v_version_publication_years" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_publication_years_parent_id_idx" ON "payload"."_research_overview_v_version_publication_years" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_office_address_order_idx" ON "payload"."_research_overview_v_version_office_address" USING btree ("_order");
  CREATE INDEX "_research_overview_v_version_office_address_parent_id_idx" ON "payload"."_research_overview_v_version_office_address" USING btree ("_parent_id");
  CREATE INDEX "_research_overview_v_version_version__status_idx" ON "payload"."_research_overview_v" USING btree ("version__status");
  CREATE INDEX "_research_overview_v_created_at_idx" ON "payload"."_research_overview_v" USING btree ("created_at");
  CREATE INDEX "_research_overview_v_updated_at_idx" ON "payload"."_research_overview_v" USING btree ("updated_at");
  CREATE INDEX "_research_overview_v_latest_idx" ON "payload"."_research_overview_v" USING btree ("latest");
  CREATE INDEX "research_areas_departments_order_idx" ON "payload"."research_areas_departments" USING btree ("_order");
  CREATE INDEX "research_areas_departments_parent_id_idx" ON "payload"."research_areas_departments" USING btree ("_parent_id");
  CREATE INDEX "research_areas__status_idx" ON "payload"."research_areas" USING btree ("_status");
  CREATE INDEX "_research_facilities_v_version_labs_order_idx" ON "payload"."_research_facilities_v_version_labs" USING btree ("_order");
  CREATE INDEX "_research_facilities_v_version_labs_parent_id_idx" ON "payload"."_research_facilities_v_version_labs" USING btree ("_parent_id");
  CREATE INDEX "_research_facilities_v_version_version__status_idx" ON "payload"."_research_facilities_v" USING btree ("version__status");
  CREATE INDEX "_research_facilities_v_created_at_idx" ON "payload"."_research_facilities_v" USING btree ("created_at");
  CREATE INDEX "_research_facilities_v_updated_at_idx" ON "payload"."_research_facilities_v" USING btree ("updated_at");
  CREATE INDEX "_research_facilities_v_latest_idx" ON "payload"."_research_facilities_v" USING btree ("latest");
  CREATE INDEX "research_centers_b3_items_order_idx" ON "payload"."research_centers_b3_items" USING btree ("_order");
  CREATE INDEX "research_centers_b3_items_parent_id_idx" ON "payload"."research_centers_b3_items" USING btree ("_parent_id");
  CREATE INDEX "research_centers_b6_items_order_idx" ON "payload"."research_centers_b6_items" USING btree ("_order");
  CREATE INDEX "research_centers_b6_items_parent_id_idx" ON "payload"."research_centers_b6_items" USING btree ("_parent_id");
  CREATE INDEX "research_centers_b9_items_order_idx" ON "payload"."research_centers_b9_items" USING btree ("_order");
  CREATE INDEX "research_centers_b9_items_parent_id_idx" ON "payload"."research_centers_b9_items" USING btree ("_parent_id");
  CREATE INDEX "research_centers__status_idx" ON "payload"."research_centers" USING btree ("_status");
  CREATE INDEX "research_sponsored_projects_b1_items_order_idx" ON "payload"."research_sponsored_projects_b1_items" USING btree ("_order");
  CREATE INDEX "research_sponsored_projects_b1_items_parent_id_idx" ON "payload"."research_sponsored_projects_b1_items" USING btree ("_parent_id");
  CREATE INDEX "research_sponsored_projects_b4_columns_order_idx" ON "payload"."research_sponsored_projects_b4_columns" USING btree ("_order");
  CREATE INDEX "research_sponsored_projects_b4_columns_parent_id_idx" ON "payload"."research_sponsored_projects_b4_columns" USING btree ("_parent_id");
  CREATE INDEX "research_sponsored_projects_b4_rows_order_idx" ON "payload"."research_sponsored_projects_b4_rows" USING btree ("_order");
  CREATE INDEX "research_sponsored_projects_b4_rows_parent_id_idx" ON "payload"."research_sponsored_projects_b4_rows" USING btree ("_parent_id");
  CREATE INDEX "research_sponsored_projects_b7_items_order_idx" ON "payload"."research_sponsored_projects_b7_items" USING btree ("_order");
  CREATE INDEX "research_sponsored_projects_b7_items_parent_id_idx" ON "payload"."research_sponsored_projects_b7_items" USING btree ("_parent_id");
  CREATE INDEX "research_sponsored_projects__status_idx" ON "payload"."research_sponsored_projects" USING btree ("_status");
  CREATE INDEX "_research_ipfc_v_version_b1_items_order_idx" ON "payload"."_research_ipfc_v_version_b1_items" USING btree ("_order");
  CREATE INDEX "_research_ipfc_v_version_b1_items_parent_id_idx" ON "payload"."_research_ipfc_v_version_b1_items" USING btree ("_parent_id");
  CREATE INDEX "_research_ipfc_v_version_b4_items_order_idx" ON "payload"."_research_ipfc_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_research_ipfc_v_version_b4_items_parent_id_idx" ON "payload"."_research_ipfc_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_research_ipfc_v_version_b6_items_order_idx" ON "payload"."_research_ipfc_v_version_b6_items" USING btree ("_order");
  CREATE INDEX "_research_ipfc_v_version_b6_items_parent_id_idx" ON "payload"."_research_ipfc_v_version_b6_items" USING btree ("_parent_id");
  CREATE INDEX "_research_ipfc_v_version_version__status_idx" ON "payload"."_research_ipfc_v" USING btree ("version__status");
  CREATE INDEX "_research_ipfc_v_created_at_idx" ON "payload"."_research_ipfc_v" USING btree ("created_at");
  CREATE INDEX "_research_ipfc_v_updated_at_idx" ON "payload"."_research_ipfc_v" USING btree ("updated_at");
  CREATE INDEX "_research_ipfc_v_latest_idx" ON "payload"."_research_ipfc_v" USING btree ("latest");
  CREATE INDEX "research_patents_b1_items_order_idx" ON "payload"."research_patents_b1_items" USING btree ("_order");
  CREATE INDEX "research_patents_b1_items_parent_id_idx" ON "payload"."research_patents_b1_items" USING btree ("_parent_id");
  CREATE INDEX "research_patents_b3_columns_order_idx" ON "payload"."research_patents_b3_columns" USING btree ("_order");
  CREATE INDEX "research_patents_b3_columns_parent_id_idx" ON "payload"."research_patents_b3_columns" USING btree ("_parent_id");
  CREATE INDEX "research_patents_b3_rows_order_idx" ON "payload"."research_patents_b3_rows" USING btree ("_order");
  CREATE INDEX "research_patents_b3_rows_parent_id_idx" ON "payload"."research_patents_b3_rows" USING btree ("_parent_id");
  CREATE INDEX "research_patents_b5_items_order_idx" ON "payload"."research_patents_b5_items" USING btree ("_order");
  CREATE INDEX "research_patents_b5_items_parent_id_idx" ON "payload"."research_patents_b5_items" USING btree ("_parent_id");
  CREATE INDEX "research_patents_b8_items_order_idx" ON "payload"."research_patents_b8_items" USING btree ("_order");
  CREATE INDEX "research_patents_b8_items_parent_id_idx" ON "payload"."research_patents_b8_items" USING btree ("_parent_id");
  CREATE INDEX "research_patents__status_idx" ON "payload"."research_patents" USING btree ("_status");
  CREATE INDEX "_research_consultancy_v_version_b2_items_order_idx" ON "payload"."_research_consultancy_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_research_consultancy_v_version_b2_items_parent_id_idx" ON "payload"."_research_consultancy_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_research_consultancy_v_version_b4_items_order_idx" ON "payload"."_research_consultancy_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_research_consultancy_v_version_b4_items_parent_id_idx" ON "payload"."_research_consultancy_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_research_consultancy_v_version_b6_columns_order_idx" ON "payload"."_research_consultancy_v_version_b6_columns" USING btree ("_order");
  CREATE INDEX "_research_consultancy_v_version_b6_columns_parent_id_idx" ON "payload"."_research_consultancy_v_version_b6_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_consultancy_v_version_b6_rows_order_idx" ON "payload"."_research_consultancy_v_version_b6_rows" USING btree ("_order");
  CREATE INDEX "_research_consultancy_v_version_b6_rows_parent_id_idx" ON "payload"."_research_consultancy_v_version_b6_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_consultancy_v_version_version__status_idx" ON "payload"."_research_consultancy_v" USING btree ("version__status");
  CREATE INDEX "_research_consultancy_v_created_at_idx" ON "payload"."_research_consultancy_v" USING btree ("created_at");
  CREATE INDEX "_research_consultancy_v_updated_at_idx" ON "payload"."_research_consultancy_v" USING btree ("updated_at");
  CREATE INDEX "_research_consultancy_v_latest_idx" ON "payload"."_research_consultancy_v" USING btree ("latest");
  CREATE INDEX "clubs_index_stats_order_idx" ON "payload"."clubs_index_stats" USING btree ("_order");
  CREATE INDEX "clubs_index_stats_parent_id_idx" ON "payload"."clubs_index_stats" USING btree ("_parent_id");
  CREATE INDEX "clubs_index__status_idx" ON "payload"."clubs_index" USING btree ("_status");
  CREATE INDEX "_clubs_activities_v_version_activities_order_idx" ON "payload"."_clubs_activities_v_version_activities" USING btree ("_order");
  CREATE INDEX "_clubs_activities_v_version_activities_parent_id_idx" ON "payload"."_clubs_activities_v_version_activities" USING btree ("_parent_id");
  CREATE INDEX "_clubs_activities_v_version_version__status_idx" ON "payload"."_clubs_activities_v" USING btree ("version__status");
  CREATE INDEX "_clubs_activities_v_created_at_idx" ON "payload"."_clubs_activities_v" USING btree ("created_at");
  CREATE INDEX "_clubs_activities_v_updated_at_idx" ON "payload"."_clubs_activities_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_activities_v_latest_idx" ON "payload"."_clubs_activities_v" USING btree ("latest");
  CREATE INDEX "clubs_detail__status_idx" ON "payload"."clubs_detail" USING btree ("_status");
  CREATE INDEX "clubs_code_facts_order_idx" ON "payload"."clubs_code_facts" USING btree ("_order");
  CREATE INDEX "clubs_code_facts_parent_id_idx" ON "payload"."clubs_code_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_code_domains_order_idx" ON "payload"."clubs_code_domains" USING btree ("_order");
  CREATE INDEX "clubs_code_domains_parent_id_idx" ON "payload"."clubs_code_domains" USING btree ("_parent_id");
  CREATE INDEX "clubs_code_collection_order_idx" ON "payload"."clubs_code_collection" USING btree ("_order");
  CREATE INDEX "clubs_code_collection_parent_id_idx" ON "payload"."clubs_code_collection" USING btree ("_parent_id");
  CREATE INDEX "clubs_code_memories_order_idx" ON "payload"."clubs_code_memories" USING btree ("_order");
  CREATE INDEX "clubs_code_memories_parent_id_idx" ON "payload"."clubs_code_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_code__status_idx" ON "payload"."clubs_code" USING btree ("_status");
  CREATE INDEX "clubs_cie_about_facts_order_idx" ON "payload"."clubs_cie_about_facts" USING btree ("_order");
  CREATE INDEX "clubs_cie_about_facts_parent_id_idx" ON "payload"."clubs_cie_about_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_about_paragraphs_order_idx" ON "payload"."clubs_cie_about_paragraphs" USING btree ("_order");
  CREATE INDEX "clubs_cie_about_paragraphs_parent_id_idx" ON "payload"."clubs_cie_about_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_vision_blocks_order_idx" ON "payload"."clubs_cie_vision_blocks" USING btree ("_order");
  CREATE INDEX "clubs_cie_vision_blocks_parent_id_idx" ON "payload"."clubs_cie_vision_blocks" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_pillars_order_idx" ON "payload"."clubs_cie_pillars" USING btree ("_order");
  CREATE INDEX "clubs_cie_pillars_parent_id_idx" ON "payload"."clubs_cie_pillars" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_rooms_order_idx" ON "payload"."clubs_cie_rooms" USING btree ("_order");
  CREATE INDEX "clubs_cie_rooms_parent_id_idx" ON "payload"."clubs_cie_rooms" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_events_order_idx" ON "payload"."clubs_cie_events" USING btree ("_order");
  CREATE INDEX "clubs_cie_events_parent_id_idx" ON "payload"."clubs_cie_events" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_facilities_order_idx" ON "payload"."clubs_cie_facilities" USING btree ("_order");
  CREATE INDEX "clubs_cie_facilities_parent_id_idx" ON "payload"."clubs_cie_facilities" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_stats_order_idx" ON "payload"."clubs_cie_stats" USING btree ("_order");
  CREATE INDEX "clubs_cie_stats_parent_id_idx" ON "payload"."clubs_cie_stats" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_values_order_idx" ON "payload"."clubs_cie_values" USING btree ("_order");
  CREATE INDEX "clubs_cie_values_parent_id_idx" ON "payload"."clubs_cie_values" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_gallery_order_idx" ON "payload"."clubs_cie_gallery" USING btree ("_order");
  CREATE INDEX "clubs_cie_gallery_parent_id_idx" ON "payload"."clubs_cie_gallery" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_emails_order_idx" ON "payload"."clubs_cie_emails" USING btree ("_order");
  CREATE INDEX "clubs_cie_emails_parent_id_idx" ON "payload"."clubs_cie_emails" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie_socials_order_idx" ON "payload"."clubs_cie_socials" USING btree ("_order");
  CREATE INDEX "clubs_cie_socials_parent_id_idx" ON "payload"."clubs_cie_socials" USING btree ("_parent_id");
  CREATE INDEX "clubs_cie__status_idx" ON "payload"."clubs_cie" USING btree ("_status");
  CREATE INDEX "student_life_facilities_facilities_order_idx" ON "payload"."student_life_facilities_facilities" USING btree ("_order");
  CREATE INDEX "student_life_facilities_facilities_parent_id_idx" ON "payload"."student_life_facilities_facilities" USING btree ("_parent_id");
  CREATE INDEX "student_life_facilities_photos_order_idx" ON "payload"."student_life_facilities_photos" USING btree ("_order");
  CREATE INDEX "student_life_facilities_photos_parent_id_idx" ON "payload"."student_life_facilities_photos" USING btree ("_parent_id");
  CREATE INDEX "student_life_facilities__status_idx" ON "payload"."student_life_facilities" USING btree ("_status");
  CREATE INDEX "student_life_discover_mlr_locations_order_idx" ON "payload"."student_life_discover_mlr_locations" USING btree ("_order");
  CREATE INDEX "student_life_discover_mlr_locations_parent_id_idx" ON "payload"."student_life_discover_mlr_locations" USING btree ("_parent_id");
  CREATE INDEX "student_life_discover_mlr__status_idx" ON "payload"."student_life_discover_mlr" USING btree ("_status");
  CREATE INDEX "_departments_reels_v_version_reels_order_idx" ON "payload"."_departments_reels_v_version_reels" USING btree ("_order");
  CREATE INDEX "_departments_reels_v_version_reels_parent_id_idx" ON "payload"."_departments_reels_v_version_reels" USING btree ("_parent_id");
  CREATE INDEX "_departments_reels_v_version_version__status_idx" ON "payload"."_departments_reels_v" USING btree ("version__status");
  CREATE INDEX "_departments_reels_v_created_at_idx" ON "payload"."_departments_reels_v" USING btree ("created_at");
  CREATE INDEX "_departments_reels_v_updated_at_idx" ON "payload"."_departments_reels_v" USING btree ("updated_at");
  CREATE INDEX "_departments_reels_v_latest_idx" ON "payload"."_departments_reels_v" USING btree ("latest");
  CREATE INDEX "departments_intake_intake_order_idx" ON "payload"."departments_intake_intake" USING btree ("_order");
  CREATE INDEX "departments_intake_intake_parent_id_idx" ON "payload"."departments_intake_intake" USING btree ("_parent_id");
  CREATE INDEX "departments_intake__status_idx" ON "payload"."departments_intake" USING btree ("_status");
  CREATE INDEX "_departments_placements_v_version_placement_stats_order_idx" ON "payload"."_departments_placements_v_version_placement_stats" USING btree ("_order");
  CREATE INDEX "_departments_placements_v_version_placement_stats_parent_id_idx" ON "payload"."_departments_placements_v_version_placement_stats" USING btree ("_parent_id");
  CREATE INDEX "_departments_placements_v_version_internship_stats_order_idx" ON "payload"."_departments_placements_v_version_internship_stats" USING btree ("_order");
  CREATE INDEX "_departments_placements_v_version_internship_stats_parent_id_idx" ON "payload"."_departments_placements_v_version_internship_stats" USING btree ("_parent_id");
  CREATE INDEX "_departments_placements_v_version_internships_order_idx" ON "payload"."_departments_placements_v_version_internships" USING btree ("_order");
  CREATE INDEX "_departments_placements_v_version_internships_parent_id_idx" ON "payload"."_departments_placements_v_version_internships" USING btree ("_parent_id");
  CREATE INDEX "_departments_placements_v_version_internship_points_order_idx" ON "payload"."_departments_placements_v_version_internship_points" USING btree ("_order");
  CREATE INDEX "_departments_placements_v_version_internship_points_parent_id_idx" ON "payload"."_departments_placements_v_version_internship_points" USING btree ("_parent_id");
  CREATE INDEX "_departments_placements_v_version_version__status_idx" ON "payload"."_departments_placements_v" USING btree ("version__status");
  CREATE INDEX "_departments_placements_v_created_at_idx" ON "payload"."_departments_placements_v" USING btree ("created_at");
  CREATE INDEX "_departments_placements_v_updated_at_idx" ON "payload"."_departments_placements_v" USING btree ("updated_at");
  CREATE INDEX "_departments_placements_v_latest_idx" ON "payload"."_departments_placements_v" USING btree ("latest");
  CREATE INDEX "_departments_mous_v_version_mous_order_idx" ON "payload"."_departments_mous_v_version_mous" USING btree ("_order");
  CREATE INDEX "_departments_mous_v_version_mous_parent_id_idx" ON "payload"."_departments_mous_v_version_mous" USING btree ("_parent_id");
  CREATE INDEX "_departments_mous_v_version_version__status_idx" ON "payload"."_departments_mous_v" USING btree ("version__status");
  CREATE INDEX "_departments_mous_v_created_at_idx" ON "payload"."_departments_mous_v" USING btree ("created_at");
  CREATE INDEX "_departments_mous_v_updated_at_idx" ON "payload"."_departments_mous_v" USING btree ("updated_at");
  CREATE INDEX "_departments_mous_v_latest_idx" ON "payload"."_departments_mous_v" USING btree ("latest");
  CREATE INDEX "departments_labels_obe_items_order_idx" ON "payload"."departments_labels_obe_items" USING btree ("_order");
  CREATE INDEX "departments_labels_obe_items_parent_id_idx" ON "payload"."departments_labels_obe_items" USING btree ("_parent_id");
  CREATE INDEX "departments_labels__status_idx" ON "payload"."departments_labels" USING btree ("_status");
  CREATE INDEX "_syllabus_cse_v_version_courses_order_idx" ON "payload"."_syllabus_cse_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_cse_v_version_courses_parent_id_idx" ON "payload"."_syllabus_cse_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_cse_v_version_older_courses_order_idx" ON "payload"."_syllabus_cse_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_cse_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_cse_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_cse_v_version_version__status_idx" ON "payload"."_syllabus_cse_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_cse_v_created_at_idx" ON "payload"."_syllabus_cse_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_cse_v_updated_at_idx" ON "payload"."_syllabus_cse_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_cse_v_latest_idx" ON "payload"."_syllabus_cse_v" USING btree ("latest");
  CREATE INDEX "syllabus_ece_courses_order_idx" ON "payload"."syllabus_ece_courses" USING btree ("_order");
  CREATE INDEX "syllabus_ece_courses_parent_id_idx" ON "payload"."syllabus_ece_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_ece_older_courses_order_idx" ON "payload"."syllabus_ece_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_ece_older_courses_parent_id_idx" ON "payload"."syllabus_ece_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_ece__status_idx" ON "payload"."syllabus_ece" USING btree ("_status");
  CREATE INDEX "_syllabus_mechanical_v_version_courses_order_idx" ON "payload"."_syllabus_mechanical_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_mechanical_v_version_courses_parent_id_idx" ON "payload"."_syllabus_mechanical_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_mechanical_v_version_older_courses_order_idx" ON "payload"."_syllabus_mechanical_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_mechanical_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_mechanical_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_mechanical_v_version_version__status_idx" ON "payload"."_syllabus_mechanical_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_mechanical_v_created_at_idx" ON "payload"."_syllabus_mechanical_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_mechanical_v_updated_at_idx" ON "payload"."_syllabus_mechanical_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_mechanical_v_latest_idx" ON "payload"."_syllabus_mechanical_v" USING btree ("latest");
  CREATE INDEX "_about_composition_v_version_people_order_idx" ON "payload"."_about_composition_v_version_people" USING btree ("_order");
  CREATE INDEX "_about_composition_v_version_people_parent_id_idx" ON "payload"."_about_composition_v_version_people" USING btree ("_parent_id");
  CREATE INDEX "_about_composition_v_version_version__status_idx" ON "payload"."_about_composition_v" USING btree ("version__status");
  CREATE INDEX "_about_composition_v_created_at_idx" ON "payload"."_about_composition_v" USING btree ("created_at");
  CREATE INDEX "_about_composition_v_updated_at_idx" ON "payload"."_about_composition_v" USING btree ("updated_at");
  CREATE INDEX "_about_composition_v_latest_idx" ON "payload"."_about_composition_v" USING btree ("latest");
  CREATE INDEX "site_menu_menus_order_idx" ON "payload"."site_menu_menus" USING btree ("_order");
  CREATE INDEX "site_menu_menus_parent_id_idx" ON "payload"."site_menu_menus" USING btree ("_parent_id");
  CREATE INDEX "site_menu_links_order_idx" ON "payload"."site_menu_links" USING btree ("_order");
  CREATE INDEX "site_menu_links_parent_id_idx" ON "payload"."site_menu_links" USING btree ("_parent_id");
  CREATE INDEX "site_menu_clubs_order_idx" ON "payload"."site_menu_clubs" USING btree ("_order");
  CREATE INDEX "site_menu_clubs_parent_id_idx" ON "payload"."site_menu_clubs" USING btree ("_parent_id");
  CREATE INDEX "site_menu__status_idx" ON "payload"."site_menu" USING btree ("_status");
  CREATE INDEX "site_side_buttons_links_order_idx" ON "payload"."site_side_buttons_links" USING btree ("_order");
  CREATE INDEX "site_side_buttons_links_parent_id_idx" ON "payload"."site_side_buttons_links" USING btree ("_parent_id");
  CREATE INDEX "site_side_buttons_sub_popup_links_order_idx" ON "payload"."site_side_buttons_sub_popup_links" USING btree ("_order");
  CREATE INDEX "site_side_buttons_sub_popup_links_parent_id_idx" ON "payload"."site_side_buttons_sub_popup_links" USING btree ("_parent_id");
  CREATE INDEX "site_side_buttons__status_idx" ON "payload"."site_side_buttons" USING btree ("_status");
  CREATE INDEX "_about_messages_principal_v_version_version__status_idx" ON "payload"."_about_messages_principal_v" USING btree ("version__status");
  CREATE INDEX "_about_messages_principal_v_created_at_idx" ON "payload"."_about_messages_principal_v" USING btree ("created_at");
  CREATE INDEX "_about_messages_principal_v_updated_at_idx" ON "payload"."_about_messages_principal_v" USING btree ("updated_at");
  CREATE INDEX "_about_messages_principal_v_latest_idx" ON "payload"."_about_messages_principal_v" USING btree ("latest");
  CREATE INDEX "campus_hostels_b2_items_order_idx" ON "payload"."campus_hostels_b2_items" USING btree ("_order");
  CREATE INDEX "campus_hostels_b2_items_parent_id_idx" ON "payload"."campus_hostels_b2_items" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b3_items_order_idx" ON "payload"."campus_hostels_b3_items" USING btree ("_order");
  CREATE INDEX "campus_hostels_b3_items_parent_id_idx" ON "payload"."campus_hostels_b3_items" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b4_items_order_idx" ON "payload"."campus_hostels_b4_items" USING btree ("_order");
  CREATE INDEX "campus_hostels_b4_items_parent_id_idx" ON "payload"."campus_hostels_b4_items" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b5_columns_order_idx" ON "payload"."campus_hostels_b5_columns" USING btree ("_order");
  CREATE INDEX "campus_hostels_b5_columns_parent_id_idx" ON "payload"."campus_hostels_b5_columns" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b5_rows_order_idx" ON "payload"."campus_hostels_b5_rows" USING btree ("_order");
  CREATE INDEX "campus_hostels_b5_rows_parent_id_idx" ON "payload"."campus_hostels_b5_rows" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b7_items_order_idx" ON "payload"."campus_hostels_b7_items" USING btree ("_order");
  CREATE INDEX "campus_hostels_b7_items_parent_id_idx" ON "payload"."campus_hostels_b7_items" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels_b8_items_order_idx" ON "payload"."campus_hostels_b8_items" USING btree ("_order");
  CREATE INDEX "campus_hostels_b8_items_parent_id_idx" ON "payload"."campus_hostels_b8_items" USING btree ("_parent_id");
  CREATE INDEX "campus_hostels__status_idx" ON "payload"."campus_hostels" USING btree ("_status");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."home_testimonials_social_links" CASCADE;
  DROP TABLE "payload"."placements_recruiters_names" CASCADE;
  DROP TABLE "payload"."iqac_overview_functions" CASCADE;
  DROP TABLE "payload"."iqac_feedback_links" CASCADE;
  DROP TABLE "payload"."_examinations_annual_reports_v_version_report_list" CASCADE;
  DROP TABLE "payload"."examinations_coe_facts" CASCADE;
  DROP TABLE "payload"."_examinations_coe_v_version_milestone_list" CASCADE;
  DROP TABLE "payload"."about_overview_stats" CASCADE;
  DROP TABLE "payload"."about_vision_mission_value_names" CASCADE;
  DROP TABLE "payload"."_academics_overview_v_version_framework_cards" CASCADE;
  DROP TABLE "payload"."admissions_fees_fee_rows" CASCADE;
  DROP TABLE "payload"."_admissions_fees_v_version_other_fees" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_placements_rows" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_innovation_gallery" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_clubs_list" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_placements_stats" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_innovation_stats" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_clubs_stats" CASCADE;
  DROP TABLE "payload"."chronicles_overview_lead_body" CASCADE;
  DROP TABLE "payload"."chronicles_overview_photo_essay" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_brief_items" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_archive_stories" CASCADE;
  DROP TABLE "payload"."examinations_downloads_policy_list" CASCADE;
  DROP TABLE "payload"."examinations_fee_results_steps" CASCADE;
  DROP TABLE "payload"."examinations_pyqs_pg_papers" CASCADE;
  DROP TABLE "payload"."_examinations_regulations_v_version_regulation_list" CASCADE;
  DROP TABLE "payload"."_examinations_timetable_external_v_version_timetables" CASCADE;
  DROP TABLE "payload"."iqac_naac_documents" CASCADE;
  DROP TABLE "payload"."placements_global_certification_why_cards" CASCADE;
  DROP TABLE "payload"."_placements_industry_readiness_v_version_modules" CASCADE;
  DROP TABLE "payload"."_placements_overview_v_version_explore_cards" CASCADE;
  DROP TABLE "payload"."_student_life_overview_v_version_memory_photos" CASCADE;
  DROP TABLE "payload"."admissions_overview_values_first_row" CASCADE;
  DROP TABLE "payload"."_admissions_overview_v_version_values_first_row" CASCADE;
  DROP TABLE "payload"."admissions_counselling_instructions" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_schedules" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_phone_numbers" CASCADE;
  DROP TABLE "payload"."_admissions_support_v_version_faqs" CASCADE;
  DROP TABLE "payload"."_admissions_scholarships_v_version_scholarships" CASCADE;
  DROP TABLE "payload"."examinations_syllabus_departments" CASCADE;
  DROP TABLE "payload"."_examinations_syllabus_v_version_regulations" CASCADE;
  DROP TABLE "payload"."placements_alumni_companies" CASCADE;
  DROP TABLE "payload"."_about_internal_governance_v_version_leaders" CASCADE;
  DROP TABLE "payload"."admissions_policies_criteria_points" CASCADE;
  DROP TABLE "payload"."_admissions_policies_v_version_criteria_points" CASCADE;
  DROP TABLE "payload"."_iqac_nav_v_version_tabs" CASCADE;
  DROP TABLE "payload"."_iqac_nav_v" CASCADE;
  DROP TABLE "payload"."about_financials_documents" CASCADE;
  DROP TABLE "payload"."about_financials" CASCADE;
  DROP TABLE "payload"."_student_life_nss_reports_v_version_documents" CASCADE;
  DROP TABLE "payload"."_student_life_nss_reports_v" CASCADE;
  DROP TABLE "payload"."admissions_quick_nav_links" CASCADE;
  DROP TABLE "payload"."admissions_quick_nav_section_links" CASCADE;
  DROP TABLE "payload"."admissions_quick_nav" CASCADE;
  DROP TABLE "payload"."_placements_overview_hero_v_version_stats" CASCADE;
  DROP TABLE "payload"."_placements_overview_hero_v_version_recruiters" CASCADE;
  DROP TABLE "payload"."_placements_overview_hero_v" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_projects_stats" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_partners" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_centres" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_policies" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_publication_years" CASCADE;
  DROP TABLE "payload"."_research_overview_v_version_office_address" CASCADE;
  DROP TABLE "payload"."_research_overview_v" CASCADE;
  DROP TABLE "payload"."research_areas_departments" CASCADE;
  DROP TABLE "payload"."research_areas" CASCADE;
  DROP TABLE "payload"."_research_facilities_v_version_labs" CASCADE;
  DROP TABLE "payload"."_research_facilities_v" CASCADE;
  DROP TABLE "payload"."research_centers_b3_items" CASCADE;
  DROP TABLE "payload"."research_centers_b6_items" CASCADE;
  DROP TABLE "payload"."research_centers_b9_items" CASCADE;
  DROP TABLE "payload"."research_centers" CASCADE;
  DROP TABLE "payload"."research_sponsored_projects_b1_items" CASCADE;
  DROP TABLE "payload"."research_sponsored_projects_b4_columns" CASCADE;
  DROP TABLE "payload"."research_sponsored_projects_b4_rows" CASCADE;
  DROP TABLE "payload"."research_sponsored_projects_b7_items" CASCADE;
  DROP TABLE "payload"."research_sponsored_projects" CASCADE;
  DROP TABLE "payload"."_research_ipfc_v_version_b1_items" CASCADE;
  DROP TABLE "payload"."_research_ipfc_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_research_ipfc_v_version_b6_items" CASCADE;
  DROP TABLE "payload"."_research_ipfc_v" CASCADE;
  DROP TABLE "payload"."research_patents_b1_items" CASCADE;
  DROP TABLE "payload"."research_patents_b3_columns" CASCADE;
  DROP TABLE "payload"."research_patents_b3_rows" CASCADE;
  DROP TABLE "payload"."research_patents_b5_items" CASCADE;
  DROP TABLE "payload"."research_patents_b8_items" CASCADE;
  DROP TABLE "payload"."research_patents" CASCADE;
  DROP TABLE "payload"."_research_consultancy_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_research_consultancy_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_research_consultancy_v_version_b6_columns" CASCADE;
  DROP TABLE "payload"."_research_consultancy_v_version_b6_rows" CASCADE;
  DROP TABLE "payload"."_research_consultancy_v" CASCADE;
  DROP TABLE "payload"."clubs_index_stats" CASCADE;
  DROP TABLE "payload"."clubs_index" CASCADE;
  DROP TABLE "payload"."_clubs_activities_v_version_activities" CASCADE;
  DROP TABLE "payload"."_clubs_activities_v" CASCADE;
  DROP TABLE "payload"."clubs_detail" CASCADE;
  DROP TABLE "payload"."clubs_code_facts" CASCADE;
  DROP TABLE "payload"."clubs_code_domains" CASCADE;
  DROP TABLE "payload"."clubs_code_collection" CASCADE;
  DROP TABLE "payload"."clubs_code_memories" CASCADE;
  DROP TABLE "payload"."clubs_code" CASCADE;
  DROP TABLE "payload"."clubs_cie_about_facts" CASCADE;
  DROP TABLE "payload"."clubs_cie_about_paragraphs" CASCADE;
  DROP TABLE "payload"."clubs_cie_vision_blocks" CASCADE;
  DROP TABLE "payload"."clubs_cie_pillars" CASCADE;
  DROP TABLE "payload"."clubs_cie_rooms" CASCADE;
  DROP TABLE "payload"."clubs_cie_events" CASCADE;
  DROP TABLE "payload"."clubs_cie_facilities" CASCADE;
  DROP TABLE "payload"."clubs_cie_stats" CASCADE;
  DROP TABLE "payload"."clubs_cie_values" CASCADE;
  DROP TABLE "payload"."clubs_cie_gallery" CASCADE;
  DROP TABLE "payload"."clubs_cie_emails" CASCADE;
  DROP TABLE "payload"."clubs_cie_socials" CASCADE;
  DROP TABLE "payload"."clubs_cie" CASCADE;
  DROP TABLE "payload"."student_life_facilities_facilities" CASCADE;
  DROP TABLE "payload"."student_life_facilities_photos" CASCADE;
  DROP TABLE "payload"."student_life_facilities" CASCADE;
  DROP TABLE "payload"."student_life_discover_mlr_locations" CASCADE;
  DROP TABLE "payload"."student_life_discover_mlr" CASCADE;
  DROP TABLE "payload"."_departments_reels_v_version_reels" CASCADE;
  DROP TABLE "payload"."_departments_reels_v" CASCADE;
  DROP TABLE "payload"."departments_intake_intake" CASCADE;
  DROP TABLE "payload"."departments_intake" CASCADE;
  DROP TABLE "payload"."_departments_placements_v_version_placement_stats" CASCADE;
  DROP TABLE "payload"."_departments_placements_v_version_internship_stats" CASCADE;
  DROP TABLE "payload"."_departments_placements_v_version_internships" CASCADE;
  DROP TABLE "payload"."_departments_placements_v_version_internship_points" CASCADE;
  DROP TABLE "payload"."_departments_placements_v" CASCADE;
  DROP TABLE "payload"."_departments_mous_v_version_mous" CASCADE;
  DROP TABLE "payload"."_departments_mous_v" CASCADE;
  DROP TABLE "payload"."departments_labels_obe_items" CASCADE;
  DROP TABLE "payload"."departments_labels" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_cse_v" CASCADE;
  DROP TABLE "payload"."syllabus_ece_courses" CASCADE;
  DROP TABLE "payload"."syllabus_ece_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_ece" CASCADE;
  DROP TABLE "payload"."_syllabus_mechanical_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_mechanical_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_mechanical_v" CASCADE;
  DROP TABLE "payload"."_about_composition_v_version_people" CASCADE;
  DROP TABLE "payload"."_about_composition_v" CASCADE;
  DROP TABLE "payload"."site_menu_menus" CASCADE;
  DROP TABLE "payload"."site_menu_links" CASCADE;
  DROP TABLE "payload"."site_menu_clubs" CASCADE;
  DROP TABLE "payload"."site_menu" CASCADE;
  DROP TABLE "payload"."site_side_buttons_links" CASCADE;
  DROP TABLE "payload"."site_side_buttons_sub_popup_links" CASCADE;
  DROP TABLE "payload"."site_side_buttons" CASCADE;
  DROP TABLE "payload"."_about_messages_principal_v" CASCADE;
  DROP TABLE "payload"."campus_hostels_b2_items" CASCADE;
  DROP TABLE "payload"."campus_hostels_b3_items" CASCADE;
  DROP TABLE "payload"."campus_hostels_b4_items" CASCADE;
  DROP TABLE "payload"."campus_hostels_b5_columns" CASCADE;
  DROP TABLE "payload"."campus_hostels_b5_rows" CASCADE;
  DROP TABLE "payload"."campus_hostels_b7_items" CASCADE;
  DROP TABLE "payload"."campus_hostels_b8_items" CASCADE;
  DROP TABLE "payload"."campus_hostels" CASCADE;
  ALTER TABLE "payload"."home_hero" DROP COLUMN "primary_label";
  ALTER TABLE "payload"."home_hero" DROP COLUMN "primary_href";
  ALTER TABLE "payload"."home_hero" DROP COLUMN "secondary_label";
  ALTER TABLE "payload"."home_hero" DROP COLUMN "secondary_href";
  ALTER TABLE "payload"."_home_hero_v" DROP COLUMN "version_primary_label";
  ALTER TABLE "payload"."_home_hero_v" DROP COLUMN "version_primary_href";
  ALTER TABLE "payload"."_home_hero_v" DROP COLUMN "version_secondary_label";
  ALTER TABLE "payload"."_home_hero_v" DROP COLUMN "version_secondary_href";
  ALTER TABLE "payload"."home_stats" DROP COLUMN "ghost_number";
  ALTER TABLE "payload"."_home_stats_v" DROP COLUMN "version_ghost_number";
  ALTER TABLE "payload"."home_achievements" DROP COLUMN "badge";
  ALTER TABLE "payload"."home_achievements" DROP COLUMN "emblem";
  ALTER TABLE "payload"."home_achievements" DROP COLUMN "emblem_label";
  ALTER TABLE "payload"."_home_achievements_v" DROP COLUMN "version_badge";
  ALTER TABLE "payload"."_home_achievements_v" DROP COLUMN "version_emblem";
  ALTER TABLE "payload"."_home_achievements_v" DROP COLUMN "version_emblem_label";
  ALTER TABLE "payload"."home_programs" DROP COLUMN "badge";
  ALTER TABLE "payload"."home_programs" DROP COLUMN "ug_tab";
  ALTER TABLE "payload"."home_programs" DROP COLUMN "pg_tab";
  ALTER TABLE "payload"."home_programs" DROP COLUMN "explore_label";
  ALTER TABLE "payload"."_home_programs_v" DROP COLUMN "version_badge";
  ALTER TABLE "payload"."_home_programs_v" DROP COLUMN "version_ug_tab";
  ALTER TABLE "payload"."_home_programs_v" DROP COLUMN "version_pg_tab";
  ALTER TABLE "payload"."_home_programs_v" DROP COLUMN "version_explore_label";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "eyebrow";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "button_label";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "button_href";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "phone_note";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "phone_note_mobile";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "phone";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "phone_href";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "card_eyebrow";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "card_title";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "card_text";
  ALTER TABLE "payload"."home_why_mlrit" DROP COLUMN "card_caption";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_eyebrow";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_button_label";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_button_href";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_phone_note";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_phone_note_mobile";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_phone";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_phone_href";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_card_eyebrow";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_card_title";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_card_text";
  ALTER TABLE "payload"."_home_why_mlrit_v" DROP COLUMN "version_card_caption";
  ALTER TABLE "payload"."home_events" DROP COLUMN "signature";
  ALTER TABLE "payload"."home_events" DROP COLUMN "next_button";
  ALTER TABLE "payload"."_home_events_v" DROP COLUMN "version_signature";
  ALTER TABLE "payload"."_home_events_v" DROP COLUMN "version_next_button";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "eyebrow";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "heading_accent";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "featured_tag";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "featured_title";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "featured_company";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "featured_note";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "button_label";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "button_href";
  ALTER TABLE "payload"."home_placements" DROP COLUMN "partners_title";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_eyebrow";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_heading_accent";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_featured_tag";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_featured_title";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_featured_company";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_featured_note";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_button_label";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_button_href";
  ALTER TABLE "payload"."_home_placements_v" DROP COLUMN "version_partners_title";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "seasons_eyebrow";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "seasons_heading";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "seasons_heading_italic";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "seasons_intro";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "year_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "offers_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "companies_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "highest_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "company_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "role_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "package_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "selected_column";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "provisional_badge";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "top_badge";
  ALTER TABLE "payload"."placements_statistics" DROP COLUMN "in_progress_text";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_seasons_eyebrow";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_seasons_heading";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_seasons_heading_italic";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_seasons_intro";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_year_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_offers_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_companies_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_highest_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_company_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_role_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_package_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_selected_column";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_provisional_badge";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_top_badge";
  ALTER TABLE "payload"."_placements_statistics_v" DROP COLUMN "version_in_progress_text";
  ALTER TABLE "payload"."placements_mous" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."placements_mous" DROP COLUMN "package_prefix";
  ALTER TABLE "payload"."_placements_mous_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."_placements_mous_v" DROP COLUMN "version_package_prefix";
  ALTER TABLE "payload"."placements_support" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."placements_support" DROP COLUMN "email_button_link";
  ALTER TABLE "payload"."placements_support" DROP COLUMN "call_button_link";
  ALTER TABLE "payload"."_placements_support_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."_placements_support_v" DROP COLUMN "version_email_button_link";
  ALTER TABLE "payload"."_placements_support_v" DROP COLUMN "version_call_button_link";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "eyebrow";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "heading";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "heading_italic";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "intro";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "mou_eyebrow";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "mou_heading";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "mou_heading_italic";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "mou_intro";
  ALTER TABLE "payload"."placements_recruiters" DROP COLUMN "mou_package_prefix";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_eyebrow";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_heading_italic";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_intro";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_mou_eyebrow";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_mou_heading";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_mou_heading_italic";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_mou_intro";
  ALTER TABLE "payload"."_placements_recruiters_v" DROP COLUMN "version_mou_package_prefix";
  ALTER TABLE "payload"."iqac_aqar" DROP COLUMN "card_label";
  ALTER TABLE "payload"."iqac_aqar" DROP COLUMN "help_text";
  ALTER TABLE "payload"."iqac_aqar" DROP COLUMN "help_call_text";
  ALTER TABLE "payload"."iqac_aqar" DROP COLUMN "help_phone";
  ALTER TABLE "payload"."_iqac_aqar_v" DROP COLUMN "version_card_label";
  ALTER TABLE "payload"."_iqac_aqar_v" DROP COLUMN "version_help_text";
  ALTER TABLE "payload"."_iqac_aqar_v" DROP COLUMN "version_help_call_text";
  ALTER TABLE "payload"."_iqac_aqar_v" DROP COLUMN "version_help_phone";
  ALTER TABLE "payload"."iqac_best_practices" DROP COLUMN "heading";
  ALTER TABLE "payload"."iqac_best_practices" DROP COLUMN "number_label";
  ALTER TABLE "payload"."_iqac_best_practices_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_iqac_best_practices_v" DROP COLUMN "version_number_label";
  ALTER TABLE "payload"."iqac_functions" DROP COLUMN "methodology_name";
  ALTER TABLE "payload"."iqac_functions" DROP COLUMN "nav_process_flow";
  ALTER TABLE "payload"."_iqac_functions_v" DROP COLUMN "version_methodology_name";
  ALTER TABLE "payload"."_iqac_functions_v" DROP COLUMN "version_nav_process_flow";
  ALTER TABLE "payload"."iqac_objectives" DROP COLUMN "policy_body";
  ALTER TABLE "payload"."iqac_objectives" DROP COLUMN "nav_goals";
  ALTER TABLE "payload"."_iqac_objectives_v" DROP COLUMN "version_policy_body";
  ALTER TABLE "payload"."_iqac_objectives_v" DROP COLUMN "version_nav_goals";
  ALTER TABLE "payload"."iqac_overview" DROP COLUMN "overview_heading";
  ALTER TABLE "payload"."iqac_overview" DROP COLUMN "overview_body";
  ALTER TABLE "payload"."iqac_overview" DROP COLUMN "quality_policy_heading";
  ALTER TABLE "payload"."iqac_overview" DROP COLUMN "quality_policy_body";
  ALTER TABLE "payload"."iqac_overview" DROP COLUMN "functions_heading";
  ALTER TABLE "payload"."_iqac_overview_v" DROP COLUMN "version_overview_heading";
  ALTER TABLE "payload"."_iqac_overview_v" DROP COLUMN "version_overview_body";
  ALTER TABLE "payload"."_iqac_overview_v" DROP COLUMN "version_quality_policy_heading";
  ALTER TABLE "payload"."_iqac_overview_v" DROP COLUMN "version_quality_policy_body";
  ALTER TABLE "payload"."_iqac_overview_v" DROP COLUMN "version_functions_heading";
  ALTER TABLE "payload"."iqac_initiatives" DROP COLUMN "nav_initiatives";
  ALTER TABLE "payload"."_iqac_initiatives_v" DROP COLUMN "version_nav_initiatives";
  ALTER TABLE "payload"."iqac_support" DROP COLUMN "toll_free_note";
  ALTER TABLE "payload"."iqac_support" DROP COLUMN "office_email";
  ALTER TABLE "payload"."_iqac_support_v" DROP COLUMN "version_toll_free_note";
  ALTER TABLE "payload"."_iqac_support_v" DROP COLUMN "version_office_email";
  ALTER TABLE "payload"."iqac_reports" DROP COLUMN "heading";
  ALTER TABLE "payload"."iqac_reports" DROP COLUMN "coming_soon";
  ALTER TABLE "payload"."_iqac_reports_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_iqac_reports_v" DROP COLUMN "version_coming_soon";
  ALTER TABLE "payload"."iqac_feedback" DROP COLUMN "heading";
  ALTER TABLE "payload"."iqac_feedback" DROP COLUMN "coming_soon";
  ALTER TABLE "payload"."_iqac_feedback_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_iqac_feedback_v" DROP COLUMN "version_coming_soon";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "heading";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "person_name";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "designation";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "phone_label";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "phone";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "email_label";
  ALTER TABLE "payload"."iqac_contact" DROP COLUMN "email";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_person_name";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_designation";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_phone_label";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_phone";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_email_label";
  ALTER TABLE "payload"."_iqac_contact_v" DROP COLUMN "version_email";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "about_accent";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "about_body1";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "about_body2";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "programmes_accent";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "dcp_heading";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "dcp_accent";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "dcp_lede";
  ALTER TABLE "payload"."iqac_nba" DROP COLUMN "dcp_cycle_label";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_about_accent";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_about_body1";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_about_body2";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_programmes_accent";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_dcp_heading";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_dcp_accent";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_dcp_lede";
  ALTER TABLE "payload"."_iqac_nba_v" DROP COLUMN "version_dcp_cycle_label";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "request_label";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "request_external";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "note_middle";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."examinations_annual_reports" DROP COLUMN "note_end";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_request_label";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_request_external";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_note_middle";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."_examinations_annual_reports_v" DROP COLUMN "version_note_end";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "intro_text";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "form_pdf";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_certificates" DROP COLUMN "email_link";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_intro_text";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_form_pdf";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_certificates_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "count_unit";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "note_middle";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "note_end";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_circulars" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_count_unit";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_note_middle";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_note_end";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_circulars_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "charter_pdf";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "escalate_intro";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "escalate_outro";
  ALTER TABLE "payload"."examinations_citizen_charter" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_charter_pdf";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_escalate_intro";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_escalate_outro";
  ALTER TABLE "payload"."_examinations_citizen_charter_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "framework_lead";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "intro_text";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "functions_lead";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "function_label";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "milestones_lead";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "profile_pdf";
  ALTER TABLE "payload"."examinations_coe" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_framework_lead";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_intro_text";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_functions_lead";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_function_label";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_milestones_lead";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_profile_pdf";
  ALTER TABLE "payload"."_examinations_coe_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."examinations_contact" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_contact" DROP COLUMN "toll_free_note";
  ALTER TABLE "payload"."examinations_contact" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_contact" DROP COLUMN "portal_link";
  ALTER TABLE "payload"."_examinations_contact_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_contact_v" DROP COLUMN "version_toll_free_note";
  ALTER TABLE "payload"."_examinations_contact_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_contact_v" DROP COLUMN "version_portal_link";
  ALTER TABLE "payload"."site_footer" DROP COLUMN "useful_title";
  ALTER TABLE "payload"."site_footer" DROP COLUMN "back_to_top";
  ALTER TABLE "payload"."site_footer" DROP COLUMN "cookies_label";
  ALTER TABLE "payload"."site_footer" DROP COLUMN "cookies_href";
  ALTER TABLE "payload"."_site_footer_v" DROP COLUMN "version_useful_title";
  ALTER TABLE "payload"."_site_footer_v" DROP COLUMN "version_back_to_top";
  ALTER TABLE "payload"."_site_footer_v" DROP COLUMN "version_cookies_label";
  ALTER TABLE "payload"."_site_footer_v" DROP COLUMN "version_cookies_href";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "founded_lead";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "founded_middle";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "growth_lead";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "growth_middle";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "alumni_lead";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "legacy_link";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "timeline_link";
  ALTER TABLE "payload"."about_overview" DROP COLUMN "pillars_heading";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_founded_lead";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_founded_middle";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_growth_lead";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_growth_middle";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_alumni_lead";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_legacy_link";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_timeline_link";
  ALTER TABLE "payload"."_about_overview_v" DROP COLUMN "version_pillars_heading";
  ALTER TABLE "payload"."about_rankings_awards" DROP COLUMN "awards_heading";
  ALTER TABLE "payload"."_about_rankings_awards_v" DROP COLUMN "version_awards_heading";
  ALTER TABLE "payload"."site_cookies" DROP COLUMN "duration_label";
  ALTER TABLE "payload"."site_cookies" DROP COLUMN "kind_label";
  ALTER TABLE "payload"."_site_cookies_v" DROP COLUMN "version_duration_label";
  ALTER TABLE "payload"."_site_cookies_v" DROP COLUMN "version_kind_label";
  ALTER TABLE "payload"."about_timeline" DROP COLUMN "eyebrow";
  ALTER TABLE "payload"."about_timeline" DROP COLUMN "title_lead";
  ALTER TABLE "payload"."about_timeline" DROP COLUMN "title_accent";
  ALTER TABLE "payload"."about_timeline" DROP COLUMN "scroll_hint";
  ALTER TABLE "payload"."_about_timeline_v" DROP COLUMN "version_eyebrow";
  ALTER TABLE "payload"."_about_timeline_v" DROP COLUMN "version_title_lead";
  ALTER TABLE "payload"."_about_timeline_v" DROP COLUMN "version_title_accent";
  ALTER TABLE "payload"."_about_timeline_v" DROP COLUMN "version_scroll_hint";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "hero_text";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "contact_admissions_link";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "view_fee_structure_link";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "image";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "image_alt";
  ALTER TABLE "payload"."admissions_b_category" DROP COLUMN "get_in_touch_link";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_hero_text";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_contact_admissions_link";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_view_fee_structure_link";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_image";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_image_alt";
  ALTER TABLE "payload"."_admissions_b_category_v" DROP COLUMN "version_get_in_touch_link";
  ALTER TABLE "payload"."admissions_fees" DROP COLUMN "how_to_apply_link";
  ALTER TABLE "payload"."_admissions_fees_v" DROP COLUMN "version_how_to_apply_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "intro_title_second_line";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "intro_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_title_second_line";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_button";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_button_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_image";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_image_alt";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "campus_image_caption";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_video";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_button";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_button_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_table_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "placements_logos_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "safety_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "safety_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "safety_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_image";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_image_alt";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_button";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "poster_button_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_image";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_image_alt";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "innovation_image_caption";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_button";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "facilities_button_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_text";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_list_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_button";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "clubs_button_link";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "closing_label";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "closing_title";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "closing_title_italic";
  ALTER TABLE "payload"."admissions_why_mlrit" DROP COLUMN "closing_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_intro_title_second_line";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_intro_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_title_second_line";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_button";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_button_link";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_image";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_image_alt";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_campus_image_caption";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_video";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_button";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_button_link";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_table_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_placements_logos_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_safety_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_safety_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_safety_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_image";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_image_alt";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_button";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_poster_button_link";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_image";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_image_alt";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_innovation_image_caption";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_button";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_facilities_button_link";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_text";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_list_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_button";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_clubs_button_link";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_closing_label";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_closing_title";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_closing_title_italic";
  ALTER TABLE "payload"."_admissions_why_mlrit_v" DROP COLUMN "version_closing_text";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "logo";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "ticker_label";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_section";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_title";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_summary";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_byline";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_image";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "lead_link";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "live_status";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "live_empty_status";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "live_empty_text";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "recent_heading";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "issue_heading";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "photo_heading";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "archive_heading";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "newsletters_heading";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "newsletters_note";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "newsletter_kicker";
  ALTER TABLE "payload"."chronicles_overview" DROP COLUMN "newsletter_button";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_logo";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_ticker_label";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_section";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_title";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_summary";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_byline";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_image";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_lead_link";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_live_status";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_live_empty_status";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_live_empty_text";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_recent_heading";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_issue_heading";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_photo_heading";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_archive_heading";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_newsletters_heading";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_newsletters_note";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_newsletter_kicker";
  ALTER TABLE "payload"."_chronicles_overview_v" DROP COLUMN "version_newsletter_button";
  ALTER TABLE "payload"."departments_pg" DROP COLUMN "m_tech_italic";
  ALTER TABLE "payload"."departments_pg" DROP COLUMN "mba_heading";
  ALTER TABLE "payload"."departments_pg" DROP COLUMN "mba_italic";
  ALTER TABLE "payload"."departments_pg" DROP COLUMN "mba_button_link";
  ALTER TABLE "payload"."_departments_pg_v" DROP COLUMN "version_m_tech_italic";
  ALTER TABLE "payload"."_departments_pg_v" DROP COLUMN "version_mba_heading";
  ALTER TABLE "payload"."_departments_pg_v" DROP COLUMN "version_mba_italic";
  ALTER TABLE "payload"."_departments_pg_v" DROP COLUMN "version_mba_button_link";
  ALTER TABLE "payload"."departments_ug" DROP COLUMN "engineering_italic";
  ALTER TABLE "payload"."_departments_ug_v" DROP COLUMN "version_engineering_italic";
  ALTER TABLE "payload"."examinations_downloads" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_downloads" DROP COLUMN "forms_lead";
  ALTER TABLE "payload"."examinations_downloads" DROP COLUMN "policy_eyebrow";
  ALTER TABLE "payload"."examinations_downloads" DROP COLUMN "policy_lead";
  ALTER TABLE "payload"."examinations_downloads" DROP COLUMN "calendars_lead";
  ALTER TABLE "payload"."_examinations_downloads_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_downloads_v" DROP COLUMN "version_forms_lead";
  ALTER TABLE "payload"."_examinations_downloads_v" DROP COLUMN "version_policy_eyebrow";
  ALTER TABLE "payload"."_examinations_downloads_v" DROP COLUMN "version_policy_lead";
  ALTER TABLE "payload"."_examinations_downloads_v" DROP COLUMN "version_calendars_lead";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "portal_link";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "steps_lead";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "results_lead";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "results_link";
  ALTER TABLE "payload"."examinations_fee_results" DROP COLUMN "contact_link";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_portal_link";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_steps_lead";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_results_lead";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_results_link";
  ALTER TABLE "payload"."_examinations_fee_results_v" DROP COLUMN "version_contact_link";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "count_unit";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "note_middle";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "phone";
  ALTER TABLE "payload"."examinations_notifications" DROP COLUMN "phone_link";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_count_unit";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_note_middle";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_phone";
  ALTER TABLE "payload"."_examinations_notifications_v" DROP COLUMN "version_phone_link";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "btech_heading";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "pg_heading";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "set_singular";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "set_plural";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "file_note";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "portal_link";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "note_extractor";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "winrar_link";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "note_or";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "seven_zip_link";
  ALTER TABLE "payload"."examinations_pyqs" DROP COLUMN "note_end";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_btech_heading";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_pg_heading";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_set_singular";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_set_plural";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_file_note";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_portal_link";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_note_extractor";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_winrar_link";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_note_or";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_seven_zip_link";
  ALTER TABLE "payload"."_examinations_pyqs_v" DROP COLUMN "version_note_end";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "view_label";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "download_label";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "policy_pdf";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "note_middle";
  ALTER TABLE "payload"."examinations_regulations" DROP COLUMN "support_link";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_view_label";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_download_label";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_policy_pdf";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_note_middle";
  ALTER TABLE "payload"."_examinations_regulations_v" DROP COLUMN "version_support_link";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "form_pdf";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "submit_text";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "email_link";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "wes_note";
  ALTER TABLE "payload"."examinations_student_verifications" DROP COLUMN "office_link";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_form_pdf";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_submit_text";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_email_link";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_wes_note";
  ALTER TABLE "payload"."_examinations_student_verifications_v" DROP COLUMN "version_office_link";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "tab_internal";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "internal_link";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "tab_external";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "external_link";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "count_lead";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "count_unit";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "circulars_link";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "note_middle";
  ALTER TABLE "payload"."examinations_timetable_external" DROP COLUMN "coe_link";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_tab_internal";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_internal_link";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_tab_external";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_external_link";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_count_lead";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_count_unit";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_circulars_link";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_note_middle";
  ALTER TABLE "payload"."_examinations_timetable_external_v" DROP COLUMN "version_coe_link";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "tab_internal";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "internal_link";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "tab_external";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "external_link";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "count_lead";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "count_unit";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "note_intro";
  ALTER TABLE "payload"."examinations_timetable_internal" DROP COLUMN "coe_link";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_tab_internal";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_internal_link";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_tab_external";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_external_link";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_count_lead";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_count_unit";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_note_intro";
  ALTER TABLE "payload"."_examinations_timetable_internal_v" DROP COLUMN "version_coe_link";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "heading";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "intro";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "serial_column";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "name_column";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "designation_column";
  ALTER TABLE "payload"."iqac_composition" DROP COLUMN "role_column";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_heading";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_intro";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_serial_column";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_name_column";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_designation_column";
  ALTER TABLE "payload"."_iqac_composition_v" DROP COLUMN "version_role_column";
  ALTER TABLE "payload"."iqac_naac" DROP COLUMN "heading_accent";
  ALTER TABLE "payload"."iqac_naac" DROP COLUMN "nav_documents";
  ALTER TABLE "payload"."_iqac_naac_v" DROP COLUMN "version_heading_accent";
  ALTER TABLE "payload"."_iqac_naac_v" DROP COLUMN "version_nav_documents";
  ALTER TABLE "payload"."placements_global_certification" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."_placements_global_certification_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."placements_industry_readiness" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."_placements_industry_readiness_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "drop_cap";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "intro_text";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "metric_word";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "reasons_heading";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "reasons_intro";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "reason_word";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "explore_heading";
  ALTER TABLE "payload"."placements_overview" DROP COLUMN "explore_word";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_drop_cap";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_intro_text";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_metric_word";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_reasons_heading";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_reasons_intro";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_reason_word";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_explore_heading";
  ALTER TABLE "payload"."_placements_overview_v" DROP COLUMN "version_explore_word";
  ALTER TABLE "payload"."research_downloads" DROP COLUMN "download_label";
  ALTER TABLE "payload"."research_downloads" DROP COLUMN "request_label";
  ALTER TABLE "payload"."_research_downloads_v" DROP COLUMN "version_download_label";
  ALTER TABLE "payload"."_research_downloads_v" DROP COLUMN "version_request_label";
  ALTER TABLE "payload"."research_support" DROP COLUMN "office_email";
  ALTER TABLE "payload"."research_support" DROP COLUMN "nav_label";
  ALTER TABLE "payload"."_research_support_v" DROP COLUMN "version_office_email";
  ALTER TABLE "payload"."_research_support_v" DROP COLUMN "version_nav_label";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "hero_image";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "person_image";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "person_alt";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "hero_quote";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "welcome_joiner";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "engagements_image";
  ALTER TABLE "payload"."student_life_overview" DROP COLUMN "engagements_alt";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_hero_image";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_person_image";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_person_alt";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_hero_quote";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_welcome_joiner";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_engagements_image";
  ALTER TABLE "payload"."_student_life_overview_v" DROP COLUMN "version_engagements_alt";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "hero_background_word";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "hero_title";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "hero_title_italic";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "why_mlrit_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "b_category_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "steps_image";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "steps_image_alt";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "step_word";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "step_of_word";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "check_details_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "b_cat_details_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "values_eyebrow";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "values_title";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "values_title_italic";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "values_text";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "values_photo_alt";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "view_fee_structure_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "explore_scholarships_link";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "fees_image";
  ALTER TABLE "payload"."admissions_overview" DROP COLUMN "fees_image_alt";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_hero_background_word";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_hero_title";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_hero_title_italic";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_why_mlrit_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_b_category_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_steps_image";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_steps_image_alt";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_step_word";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_step_of_word";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_check_details_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_b_cat_details_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_values_eyebrow";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_values_title";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_values_title_italic";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_values_text";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_values_photo_alt";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_view_fee_structure_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_explore_scholarships_link";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_fees_image";
  ALTER TABLE "payload"."_admissions_overview_v" DROP COLUMN "version_fees_image_alt";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_text";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_card_title";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_card_text";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_button";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_pdf";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "cutoff_download_name";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "b_category_title";
  ALTER TABLE "payload"."admissions_counselling" DROP COLUMN "b_category_form";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_text";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_card_title";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_card_text";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_button";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_pdf";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_cutoff_download_name";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_b_category_title";
  ALTER TABLE "payload"."_admissions_counselling_v" DROP COLUMN "version_b_category_form";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "result_word";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "results_word";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "no_results_text";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "no_results_hint";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "serial_number_heading";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "no_email_text";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "no_email_text_mobile";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "reach_us_text";
  ALTER TABLE "payload"."admissions_support" DROP COLUMN "eapcet_code_value";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_result_word";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_results_word";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_no_results_text";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_no_results_hint";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_serial_number_heading";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_no_email_text";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_no_email_text_mobile";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_reach_us_text";
  ALTER TABLE "payload"."_admissions_support_v" DROP COLUMN "version_eapcet_code_value";
  ALTER TABLE "payload"."admissions_scholarships" DROP COLUMN "side_menu_label";
  ALTER TABLE "payload"."admissions_scholarships" DROP COLUMN "eligibility_heading";
  ALTER TABLE "payload"."admissions_scholarships" DROP COLUMN "benefit_heading";
  ALTER TABLE "payload"."admissions_scholarships" DROP COLUMN "how_to_apply_heading";
  ALTER TABLE "payload"."admissions_scholarships" DROP COLUMN "epass_portal_link";
  ALTER TABLE "payload"."_admissions_scholarships_v" DROP COLUMN "version_side_menu_label";
  ALTER TABLE "payload"."_admissions_scholarships_v" DROP COLUMN "version_eligibility_heading";
  ALTER TABLE "payload"."_admissions_scholarships_v" DROP COLUMN "version_benefit_heading";
  ALTER TABLE "payload"."_admissions_scholarships_v" DROP COLUMN "version_how_to_apply_heading";
  ALTER TABLE "payload"."_admissions_scholarships_v" DROP COLUMN "version_epass_portal_link";
  ALTER TABLE "payload"."admissions_by_degree" DROP COLUMN "seats_word";
  ALTER TABLE "payload"."admissions_by_degree" DROP COLUMN "explore_button";
  ALTER TABLE "payload"."_admissions_by_degree_v" DROP COLUMN "version_seats_word";
  ALTER TABLE "payload"."_admissions_by_degree_v" DROP COLUMN "version_explore_button";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "side_label";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "soon_label";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "full_syllabus_text";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "download_label";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "subject_singular";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "subject_plural";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "subjects_hint";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "theory_label";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "lab_label";
  ALTER TABLE "payload"."examinations_syllabus" DROP COLUMN "portal_link";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_side_label";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_soon_label";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_full_syllabus_text";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_download_label";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_subject_singular";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_subject_plural";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_subjects_hint";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_theory_label";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_lab_label";
  ALTER TABLE "payload"."_examinations_syllabus_v" DROP COLUMN "version_portal_link";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "side_nav_label";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "intro";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "intro_second";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "portal_tooltip";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "contact_button_link";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_eyebrow";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_heading";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_heading_italic";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_intro";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_hint_highlight";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_hint";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "globe_watermark";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "mobile_hint";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "placement_word";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "placements_word";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "company_word";
  ALTER TABLE "payload"."placements_alumni" DROP COLUMN "companies_word";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_side_nav_label";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_intro";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_intro_second";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_portal_tooltip";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_contact_button_link";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_eyebrow";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_heading";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_heading_italic";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_intro";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_hint_highlight";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_hint";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_globe_watermark";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_mobile_hint";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_placement_word";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_placements_word";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_company_word";
  ALTER TABLE "payload"."_placements_alumni_v" DROP COLUMN "version_companies_word";
  ALTER TABLE "payload"."about_internal_governance" DROP COLUMN "heading_lead";
  ALTER TABLE "payload"."about_internal_governance" DROP COLUMN "play_label";
  ALTER TABLE "payload"."_about_internal_governance_v" DROP COLUMN "version_heading_lead";
  ALTER TABLE "payload"."_about_internal_governance_v" DROP COLUMN "version_play_label";
  ALTER TABLE "payload"."site_faculty_profile" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "payload"."site_faculty_profile" DROP COLUMN "experience_years";
  ALTER TABLE "payload"."site_faculty_profile" DROP COLUMN "orcid";
  ALTER TABLE "payload"."site_faculty_profile" DROP COLUMN "back_link";
  ALTER TABLE "payload"."_site_faculty_profile_v" DROP COLUMN "version_hero_eyebrow";
  ALTER TABLE "payload"."_site_faculty_profile_v" DROP COLUMN "version_experience_years";
  ALTER TABLE "payload"."_site_faculty_profile_v" DROP COLUMN "version_orcid";
  ALTER TABLE "payload"."_site_faculty_profile_v" DROP COLUMN "version_back_link";
  ALTER TABLE "payload"."site_research_profile" DROP COLUMN "browse_lead";
  ALTER TABLE "payload"."_site_research_profile_v" DROP COLUMN "version_browse_lead";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "hero_title";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "hero_italic";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "hero_text";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "not_published";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "back_link";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "year_semester";
  ALTER TABLE "payload"."site_syllabus_regulation" DROP COLUMN "semester_title";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_hero_eyebrow";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_hero_title";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_hero_italic";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_hero_text";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_not_published";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_back_link";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_year_semester";
  ALTER TABLE "payload"."_site_syllabus_regulation_v" DROP COLUMN "version_semester_title";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "hero_title";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "hero_italic";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "hero_text";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "courses_italic";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "not_published";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "back_link";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "subject_count";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "other_semesters_italic";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "other_semesters_text";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "semester_button";
  ALTER TABLE "payload"."site_syllabus_semester" DROP COLUMN "regulation_button";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_hero_eyebrow";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_hero_title";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_hero_italic";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_hero_text";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_courses_italic";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_not_published";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_back_link";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_subject_count";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_other_semesters_italic";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_other_semesters_text";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_semester_button";
  ALTER TABLE "payload"."_site_syllabus_semester_v" DROP COLUMN "version_regulation_button";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "criteria_title";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "criteria_text";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "reservation_title";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "reservation_text";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "conduct_title";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "ragging_title";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "ragging_text";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "ugc_helpline_number";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "mlrit_helpline_number";
  ALTER TABLE "payload"."admissions_policies" DROP COLUMN "grievance_title";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_criteria_title";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_criteria_text";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_reservation_title";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_reservation_text";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_conduct_title";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_ragging_title";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_ragging_text";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_ugc_helpline_number";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_mlrit_helpline_number";
  ALTER TABLE "payload"."_admissions_policies_v" DROP COLUMN "version_grievance_title";
  DROP TYPE "payload"."enum__iqac_nav_v_version_status";
  DROP TYPE "payload"."enum_about_financials_status";
  DROP TYPE "payload"."enum__student_life_nss_reports_v_version_status";
  DROP TYPE "payload"."enum_admissions_quick_nav_status";
  DROP TYPE "payload"."enum__placements_overview_hero_v_version_status";
  DROP TYPE "payload"."enum__research_overview_v_version_status";
  DROP TYPE "payload"."enum_research_areas_status";
  DROP TYPE "payload"."enum__research_facilities_v_version_status";
  DROP TYPE "payload"."enum_research_centers_status";
  DROP TYPE "payload"."enum_research_sponsored_projects_status";
  DROP TYPE "payload"."enum__research_ipfc_v_version_status";
  DROP TYPE "payload"."enum_research_patents_status";
  DROP TYPE "payload"."enum__research_consultancy_v_version_status";
  DROP TYPE "payload"."enum_clubs_index_status";
  DROP TYPE "payload"."enum__clubs_activities_v_version_status";
  DROP TYPE "payload"."enum_clubs_detail_status";
  DROP TYPE "payload"."enum_clubs_code_status";
  DROP TYPE "payload"."enum_clubs_cie_status";
  DROP TYPE "payload"."enum_student_life_facilities_status";
  DROP TYPE "payload"."enum_student_life_discover_mlr_status";
  DROP TYPE "payload"."enum__departments_reels_v_version_status";
  DROP TYPE "payload"."enum_departments_intake_status";
  DROP TYPE "payload"."enum__departments_placements_v_version_status";
  DROP TYPE "payload"."enum__departments_mous_v_version_status";
  DROP TYPE "payload"."enum_departments_labels_status";
  DROP TYPE "payload"."enum__syllabus_cse_v_version_status";
  DROP TYPE "payload"."enum_syllabus_ece_status";
  DROP TYPE "payload"."enum__syllabus_mechanical_v_version_status";
  DROP TYPE "payload"."enum__about_composition_v_version_status";
  DROP TYPE "payload"."enum_site_menu_status";
  DROP TYPE "payload"."enum_site_side_buttons_status";
  DROP TYPE "payload"."enum__about_messages_principal_v_version_status";
  DROP TYPE "payload"."enum_campus_hostels_status";`)
}
