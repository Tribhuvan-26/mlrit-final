import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Tables for every page section. Only adds. Split in parts, each in its own
 * transaction: all of it at once needs more locks than the live database has.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum_iqac_nav_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_iqac_distinctiveness_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__iqac_distinctiveness_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__iqac_policies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_student_life_nss_reports_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_placements_overview_hero_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_quick_nav_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_overview_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_facilities_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_ipfc_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_consultancy_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_policies_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_policies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__examinations_menu_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__campus_transport_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_activities_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_memories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_came_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_reels_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_labs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_placements_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_mous_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_subjects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_cse_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_aiml_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_mechanical_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_composition_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_quick_nav_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_messages_principal_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__admissions_eligibility_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__admissions_fee_structure_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__campus_cafeteria_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."iqac_overview_mission_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_iqac_reports_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_annual_reports_report_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link" varchar,
  	"is_external" varchar,
  	"is_latest" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_citizen_charter_v_version_service_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"service" varchar,
  	"description" varchar,
  	"timeline" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_coe_v_version_function_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_footer_v_version_useful_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."about_vision_mission_mission_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."academics_overview_programme_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"body" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_fees_fee_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"title" varchar,
  	"via" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_fees_v_version_fee_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"programme" varchar,
  	"tuition" varchar,
  	"total" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_placements_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_innovation_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_clubs_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_campus_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_poster_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_facilities_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"title" varchar,
  	"sub" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_issue_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"meta" varchar,
  	"img" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_lead_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_photo_essay" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"href" varchar,
  	"img" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_downloads_form_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_downloads_v_version_calendar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"is_current" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_pyqs_btech_papers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_regulations_document_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"badge" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_timetable_external_timetables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"programme" varchar,
  	"regulation" varchar,
  	"period" varchar,
  	"is_current" varchar,
  	"pdf" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_iqac_composition_v_version_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"name" varchar,
  	"designation" varchar,
  	"role" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_global_certification_cert_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"issuer" varchar,
  	"description" varchar,
  	"skills" varchar,
  	"students_count" varchar,
  	"logo_src" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_industry_readiness_branches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"branch" varchar,
  	"curriculum" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_placements_overview_v_version_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."student_life_overview_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_overview_scholarship_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_overview_v_version_scholarship_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"image" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_b_category_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_support_help_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"sub" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_scholarships_scholarships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"amount" varchar,
  	"eligibility" varchar,
  	"benefit" varchar,
  	"how_to_apply" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_by_degree_v_version_criteria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"exam" varchar,
  	"qualification" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_syllabus_v_version_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"short_name" varchar,
  	"name" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."placements_alumni_countries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"flag" varchar,
  	"lat" numeric,
  	"lon" numeric,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_internal_governance_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"message" varchar,
  	"accent" varchar,
  	"video" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_site_research_profile_v_version_browse_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_policies_grievance_levels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_policies_v_version_grievance_levels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_nav_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_iqac_nav_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."iqac_distinctiveness_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_distinctiveness_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"bullets" varchar,
  	"paragraph" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_distinctiveness" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'IQAC',
  	"header_title" varchar DEFAULT 'Distinctiveness',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'What sets MLR Institute of Technology apart in how it educates and serves.',
  	"heading" varchar DEFAULT 'Service-Driven Learning: Community Engagement through the National Service Scheme',
  	"_status" "payload"."enum_iqac_distinctiveness_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_iqac_distinctiveness_v_version_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_distinctiveness_v_version_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"bullets" varchar,
  	"paragraph" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_distinctiveness_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'IQAC',
  	"version_header_title" varchar DEFAULT 'Distinctiveness',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'What sets MLR Institute of Technology apart in how it educates and serves.',
  	"version_heading" varchar DEFAULT 'Service-Driven Learning: Community Engagement through the National Service Scheme',
  	"version__status" "payload"."enum__iqac_distinctiveness_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_iqac_policies_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_policies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'IQAC',
  	"version_header_title" varchar DEFAULT 'Policies',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'Institutional policies governing admission, examination, research, intellectual property, consultancy and student welfare.',
  	"version_heading" varchar DEFAULT 'Policy Documents',
  	"version_intro" varchar DEFAULT 'Download institutional policy documents by area.',
  	"version_open_label" varchar DEFAULT 'Open →',
  	"version__status" "payload"."enum__iqac_policies_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."student_life_nss_reports_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."student_life_nss_reports" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'Student Life',
  	"header_title" varchar DEFAULT 'NSS Event Reports',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'Annual reports and event reports from the National Service Scheme cell at MLRIT.',
  	"heading" varchar DEFAULT 'Reports',
  	"intro" varchar DEFAULT 'NSS reports hosted on the institutional file server.',
  	"open_label" varchar DEFAULT 'Open →',
  	"_status" "payload"."enum_student_life_nss_reports_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."placements_overview_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_overview_hero_recruiters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_overview_hero" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Training & Placement Cell',
  	"heading_lead" varchar DEFAULT 'Where',
  	"heading_italic" varchar DEFAULT 'careers',
  	"heading_end" varchar DEFAULT 'take flight.',
  	"intro_lead" varchar DEFAULT 'Twenty-one years. Thousands of alumni across Fortune-500 companies, global MNCs and high-growth startups. Every year, MLRIT places',
  	"intro_bold" varchar DEFAULT '81%+ of its graduates',
  	"intro_tail" varchar DEFAULT '— this is what makes it possible.',
  	"stat_word" varchar DEFAULT 'Highlight',
  	"recruiters_heading" varchar DEFAULT 'Recent Recruiters',
  	"primary_button" varchar DEFAULT 'View Placement Statistics →',
  	"primary_button_link" varchar DEFAULT '/placements/statistics',
  	"secondary_button" varchar DEFAULT 'Reach Placements Cell',
  	"secondary_button_link" varchar DEFAULT '/placements/support',
  	"_status" "payload"."enum_placements_overview_hero_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_quick_nav_v_version_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_quick_nav_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__research_quick_nav_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_overview_projects_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview_centres" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"name" varchar,
  	"description" varchar,
  	"areas" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview_policies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview_publication_years" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"count" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview_office_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_overview" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"projects_eyebrow" varchar DEFAULT '04 · Sponsored Research Projects',
  	"projects_title" varchar DEFAULT 'Externally funded research,',
  	"projects_accent" varchar DEFAULT 'at scale.',
  	"projects_intro" varchar DEFAULT 'MLRIT faculty lead funded projects from national agencies and industry partners — from initial proposal through completion and outcome reporting.',
  	"partners_heading" varchar DEFAULT 'Funding Partners',
  	"projects_button" varchar DEFAULT 'View All Projects →',
  	"projects_link" varchar DEFAULT '/research/sponsored-projects',
  	"centres_eyebrow" varchar DEFAULT '05 · Research Centres',
  	"centres_title" varchar DEFAULT 'Three JNTUH-recognised centres carry',
  	"centres_accent" varchar DEFAULT 'the day-to-day work.',
  	"centres_intro" varchar DEFAULT 'Each centre hosts doctoral scholars, runs sponsored projects, and produces the bulk of the institute''s peer-reviewed publications and patents.',
  	"centres_button" varchar DEFAULT 'View Research Centres in detail →',
  	"centres_link" varchar DEFAULT '/research/centers',
  	"policies_eyebrow" varchar DEFAULT '07 · Research Policies',
  	"policies_title" varchar DEFAULT 'Four approved policies',
  	"policies_accent" varchar DEFAULT 'govern all research.',
  	"policies_intro" varchar DEFAULT 'All research activity at MLRIT is governed by four formal policies, reviewed periodically by the R&D Committee.',
  	"policies_button" varchar DEFAULT 'View Policies & Forms in full →',
  	"policies_link" varchar DEFAULT '/research/policies',
  	"publications_eyebrow" varchar DEFAULT '08 · Publications',
  	"publications_title" varchar DEFAULT 'Peer-reviewed research output',
  	"publications_accent" varchar DEFAULT 'since 2016.',
  	"publications_intro" varchar DEFAULT 'MLRIT faculty and scholars publish in SCI, Scopus, UGC-CARE and ABDC-indexed journals and conferences. Year-wise consolidated lists are maintained by the R&D Cell.',
  	"publications_button" varchar DEFAULT 'View All Publications →',
  	"publications_link" varchar DEFAULT '/research/publications',
  	"patents_button" varchar DEFAULT 'View Patents →',
  	"patents_link" varchar DEFAULT '/research/patents',
  	"contact_eyebrow" varchar DEFAULT '10 · Contact Us',
  	"contact_title" varchar DEFAULT 'Reach the',
  	"contact_accent" varchar DEFAULT 'Dean Research.',
  	"contact_intro" varchar DEFAULT 'For sponsored projects, research scholars, publications, patents, consultancy, or any research-related enquiry — write or call directly.',
  	"contact_role" varchar DEFAULT 'Dean — Research & Development',
  	"contact_name" varchar DEFAULT 'Dr. T. Arun Kumar',
  	"contact_institute" varchar DEFAULT 'MLR Institute of Technology',
  	"phone_label" varchar DEFAULT 'Phone',
  	"phone" varchar DEFAULT '+91 94914 65303',
  	"email_label" varchar DEFAULT 'Email',
  	"email" varchar DEFAULT 'deanresearch@mlrit.ac.in',
  	"office_label" varchar DEFAULT 'Office',
  	"contact_button" varchar DEFAULT 'Write to the Dean Research',
  	"_status" "payload"."enum_research_overview_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_facilities_labs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_facilities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT '06 · Research Facilities',
  	"title_lead" varchar DEFAULT 'Labs and resources that',
  	"title_accent" varchar DEFAULT 'support the work.',
  	"intro" varchar DEFAULT 'MLRIT''s three research centres operate purpose-built laboratories backed by industry-grade tooling. Faculty and scholars get day-to-day access to the resources they need.',
  	"_status" "payload"."enum_research_facilities_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_ipfc_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_ipfc_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_ipfc_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_ipfc" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b2_text" varchar DEFAULT 'The centre supports the complete intellectual property lifecycle — prior-art search, drafting, filing, prosecution, and commercialisation — for the institute community and the wider MSME ecosystem.',
  	"b3_eyebrow" varchar DEFAULT 'Who we serve',
  	"b3_title" varchar DEFAULT 'Five primary',
  	"b3_italic" varchar DEFAULT 'beneficiary groups.',
  	"b5_eyebrow" varchar DEFAULT 'What we do',
  	"b5_title" varchar DEFAULT 'Services across',
  	"b5_italic" varchar DEFAULT 'the IP lifecycle.',
  	"b7_eyebrow" varchar DEFAULT 'Contact',
  	"b7_title" varchar DEFAULT 'Have an invention',
  	"b7_italic" varchar DEFAULT 'to protect?',
  	"b8_text" varchar DEFAULT 'Write to the IPFC — we respond within three working days.',
  	"b9_label" varchar DEFAULT 'Email the IPFC',
  	"b9_href" varchar DEFAULT 'mailto:ipfc@mlrit.ac.in',
  	"_status" "payload"."enum_research_ipfc_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_consultancy_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_consultancy_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_consultancy_b6_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_consultancy_b6_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"c4" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_consultancy" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'Service Categories',
  	"b1_title" varchar DEFAULT 'What we can',
  	"b1_italic" varchar DEFAULT 'take on.',
  	"b3_eyebrow" varchar DEFAULT 'Engagement Process',
  	"b3_title" varchar DEFAULT 'How an engagement',
  	"b3_italic" varchar DEFAULT 'runs.',
  	"b5_eyebrow" varchar DEFAULT 'Executive Development',
  	"b5_title" varchar DEFAULT 'EDP',
  	"b5_italic" varchar DEFAULT 'programmes.',
  	"b7_text" varchar DEFAULT 'Delivery options include in-person weekend cohorts at MLRIT, client-site delivery, online/hybrid sessions via Zoom or Teams, and customised organisational tracks.',
  	"b8_eyebrow" varchar DEFAULT 'Engage MLRIT',
  	"b8_title" varchar DEFAULT 'Start a',
  	"b8_italic" varchar DEFAULT 'conversation.',
  	"b9_text" varchar DEFAULT 'Submit a one-page brief to the R&D Cell; we respond within two working days with faculty recommendations and next steps.',
  	"b10_label" varchar DEFAULT 'Email the R&D Cell',
  	"b10_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"_status" "payload"."enum_research_consultancy_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_policies_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b7_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b7_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b8_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b8_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b9_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b9_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies_b11_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_policies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'Policies',
  	"b1_title" varchar DEFAULT 'Four approved',
  	"b1_italic" varchar DEFAULT 'policies.',
  	"b3_eyebrow" varchar DEFAULT 'Forms',
  	"b3_title" varchar DEFAULT 'Downloadable',
  	"b3_italic" varchar DEFAULT 'forms.',
  	"b5_eyebrow" varchar DEFAULT 'Research Incentive Scheme',
  	"b5_title" varchar DEFAULT 'Rewards for',
  	"b5_italic" varchar DEFAULT 'research outputs.',
  	"b6_text" varchar DEFAULT 'The scheme rewards permanent faculty across departments for verified research outputs, administered through the R&D Committee.',
  	"b7_caption" varchar DEFAULT 'Publication awards.',
  	"b8_caption" varchar DEFAULT 'Patent awards.',
  	"b9_caption" varchar DEFAULT 'Sponsored-project and consultancy rewards.',
  	"b10_eyebrow" varchar DEFAULT 'Support',
  	"b10_title" varchar DEFAULT 'Who to',
  	"b10_italic" varchar DEFAULT 'write to.',
  	"_status" "payload"."enum_research_policies_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_policies_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b7_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b7_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b8_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b8_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b9_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b9_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v_version_b11_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"sub" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_policies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'Policies',
  	"version_b1_title" varchar DEFAULT 'Four approved',
  	"version_b1_italic" varchar DEFAULT 'policies.',
  	"version_b3_eyebrow" varchar DEFAULT 'Forms',
  	"version_b3_title" varchar DEFAULT 'Downloadable',
  	"version_b3_italic" varchar DEFAULT 'forms.',
  	"version_b5_eyebrow" varchar DEFAULT 'Research Incentive Scheme',
  	"version_b5_title" varchar DEFAULT 'Rewards for',
  	"version_b5_italic" varchar DEFAULT 'research outputs.',
  	"version_b6_text" varchar DEFAULT 'The scheme rewards permanent faculty across departments for verified research outputs, administered through the R&D Committee.',
  	"version_b7_caption" varchar DEFAULT 'Publication awards.',
  	"version_b8_caption" varchar DEFAULT 'Patent awards.',
  	"version_b9_caption" varchar DEFAULT 'Sponsored-project and consultancy rewards.',
  	"version_b10_eyebrow" varchar DEFAULT 'Support',
  	"version_b10_title" varchar DEFAULT 'Who to',
  	"version_b10_italic" varchar DEFAULT 'write to.',
  	"version__status" "payload"."enum__research_policies_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_examinations_menu_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_menu_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__examinations_menu_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_campus_transport_v_version_incharges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_transport_v_version_routes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route_number" numeric,
  	"stops" varchar,
  	"incharge_name" varchar,
  	"incharge_contact" varchar,
  	"driver_name" varchar,
  	"driver_contact" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_transport_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'Campus Transport',
  	"version_title" varchar DEFAULT 'College Bus Routes',
  	"version_title_italic" varchar DEFAULT '27 routes, Hyderabad to Dundigal',
  	"version_intro" varchar DEFAULT 'Institute-operated bus services connecting Hyderabad, Secunderabad and Sangareddy to the MLRIT campus at Dundigal. Find the bus that passes your area, preview its path on the map and call the route incharge directly.',
  	"version_search_placeholder" varchar DEFAULT 'Search your area or stop, e.g. Miyapur',
  	"version_route_count" varchar DEFAULT '{shown} of {total} routes',
  	"version_no_results" varchar DEFAULT 'No route stops at “{search}”. Try an area name such as Miyapur, Uppal or Ameerpet.',
  	"version_via_label" varchar DEFAULT 'via',
  	"version_route_label" varchar DEFAULT 'Route',
  	"version_destination" varchar DEFAULT 'MLRIT',
  	"version_stop_count" varchar DEFAULT '{count} stops',
  	"version_distance" varchar DEFAULT 'approx. {km} km by road',
  	"version_incharge_label" varchar DEFAULT 'Route Incharge',
  	"version_driver_label" varchar DEFAULT 'Driver',
  	"version_map_note" varchar DEFAULT 'The map is an animated preview of the route, not live GPS tracking. Stop positions are approximate — for pick-up timings, call the route incharge.',
  	"version_map_unavailable" varchar DEFAULT 'Map unavailable for this route.',
  	"version_map_follow" varchar DEFAULT 'Follow',
  	"version_map_free" varchar DEFAULT 'Free',
  	"version_map_overview" varchar DEFAULT 'Overview',
  	"version_map_starts_at" varchar DEFAULT 'Starts at',
  	"version_map_passed" varchar DEFAULT 'Passed',
  	"version_map_arrived" varchar DEFAULT 'Arrived',
  	"version_map_now" varchar DEFAULT 'Now',
  	"version_incharges_heading" varchar DEFAULT 'Transport Incharges',
  	"version_incharges_label" varchar DEFAULT 'Transport Incharge',
  	"version_footnote" varchar DEFAULT 'Routes and contacts verified from mlrit.ac.in/campus-life/transport-facility/ · Confirm current details with the transport office.',
  	"version__status" "payload"."enum__campus_transport_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_activities_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_activities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_clubs_activities_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_memories_v_version_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"image" varchar,
  	"alt" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_memories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__clubs_memories_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_clubs_came_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_came_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_came_v_version_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"video" varchar,
  	"image" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_came_v_version_memories" (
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
  CREATE TABLE "payload"."_clubs_came_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/came-hero.mp4',
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · CAME · Creating Aspirations for Meeting Elevation',
  	"version_scroll_label" varchar DEFAULT 'Scroll',
  	"version_quote" varchar DEFAULT 'Not every skill that matters fits in a lecture hall.',
  	"version_quote_eyebrow" varchar DEFAULT 'CAME · MLRIT',
  	"version_about_heading" varchar DEFAULT 'What is CAME?',
  	"version_about_text" varchar DEFAULT 'CAME — Creating Aspirations for Meeting Elevation — is the cultural and student engagement platform of MLR Institute of Technology, dedicated to enriching campus life through creativity, cultural expression, and active student participation. The club provides students with opportunities to showcase and develop their talents across dance, music, drama and skits, anchoring, cultural presentations, and event coordination. CAME plays an active role in the planning and execution of major institutional programmes, cultural celebrations, awareness initiatives, national events, and student-centric activities.',
  	"version_how_eyebrow" varchar DEFAULT 'How it works',
  	"version_how_heading" varchar DEFAULT 'Four domains. One stage.',
  	"version_book_mark" varchar DEFAULT 'CAME · MLRIT',
  	"version_cover_title" varchar DEFAULT 'What
  We Do?',
  	"version_cover_text" varchar DEFAULT 'Four domains of cultural action — from stage performances to institutional ceremonies.',
  	"version_open_hint" varchar DEFAULT 'Click to open',
  	"version_prev_hint" varchar DEFAULT '← prev',
  	"version_next_hint" varchar DEFAULT 'next →',
  	"version_close_hint" varchar DEFAULT 'close →',
  	"version_collection_number" varchar DEFAULT '02',
  	"version_collection_heading" varchar DEFAULT 'Collection',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from CAME',
  	"version_memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"version__status" "payload"."enum__clubs_came_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_reels_reels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"reel_url" varchar,
  	"thumbnail" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_reels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_reels_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_labs_v_version_labs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"desc" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_labs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_labs_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_placements_placement_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_placements_internship_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_placements_internships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"company" varchar,
  	"type" varchar,
  	"students" varchar,
  	"year" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_placements_internship_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_placements" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_placements_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."departments_mous_mous" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"domain" varchar,
  	"logo" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_mous" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_mous_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_subjects_v_version_subjects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"faculty" varchar,
  	"subject" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_subjects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_subjects_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_syllabus_documents_v_version_regulations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"slug" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_syllabus_documents_v_version_complete_pdfs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"regulation" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_syllabus_documents_v_version_fallback_pdfs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"program" varchar,
  	"regulation" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_syllabus_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_documents_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_cse_courses" (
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
  CREATE TABLE "payload"."syllabus_cse_older_courses" (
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
  CREATE TABLE "payload"."syllabus_cse" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_cse_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_aiml_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_aiml_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_aiml_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_aiml_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_mechanical_courses" (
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
  CREATE TABLE "payload"."syllabus_mechanical_older_courses" (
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
  CREATE TABLE "payload"."syllabus_mechanical" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_mechanical_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."about_composition_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"department" varchar,
  	"name" varchar,
  	"designation" varchar,
  	"photo" varchar,
  	"borderless" varchar,
  	"faculty_slug" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_composition" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'About MLRIT',
  	"header_title" varchar DEFAULT 'Our',
  	"header_italic" varchar DEFAULT 'Composition.',
  	"header_intro" varchar DEFAULT 'The Deans, Associate Deans and Heads of Department who lead MLR Institute of Technology.',
  	"eyebrow" varchar DEFAULT 'Administration',
  	"title_lead" varchar DEFAULT 'Deans, Associate Deans',
  	"title_accent" varchar DEFAULT '& HoDs.',
  	"intro" varchar DEFAULT 'Deans and Associate Deans lead the institution''s academic and administrative wings; Heads of Department lead each academic department.',
  	"_status" "payload"."enum_about_composition_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_quick_nav_v_version_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_quick_nav_v_version_jump_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"label" varchar,
  	"anchor" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_quick_nav_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__about_quick_nav_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."about_messages_principal" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'We believe that engineering education is most powerful when it is hands-on, industry-aligned and research-driven. At MLRIT, we have built that — across 11 departments, with a faculty team that mentors every student from the first class to the final capstone. Welcome to a place where ideas turn into engineering.',
  	"b1_attribution" varchar DEFAULT 'Dr. S.V.S. Prasad',
  	"b1_role" varchar DEFAULT 'Principal, MLR Institute of Technology',
  	"b2_text" varchar DEFAULT 'Under the Principal''s leadership, MLRIT has expanded into autonomous status, launched five new UG programmes, and grown its research-active doctoral faculty to over 25. The placement record — capped by the ₹51 LPA top package of 2026 — speaks to a curriculum that meets industry where industry is heading.',
  	"b3_label" varchar DEFAULT 'Explore academics →',
  	"b3_href" varchar DEFAULT '/academics',
  	"_status" "payload"."enum_about_messages_principal_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v_version_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_eligibility_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'Undergraduate',
  	"version_b1_title" varchar DEFAULT 'B.Tech',
  	"version_b1_italic" varchar DEFAULT 'Eligibility',
  	"version_b2_title" varchar DEFAULT 'Convener Quota (70% of seats)',
  	"version_b3_title" varchar DEFAULT 'Management Quota (30% of seats)',
  	"version_b4_title" varchar DEFAULT 'Lateral Entry to B.Tech (2nd Year)',
  	"version_b5_eyebrow" varchar DEFAULT 'Postgraduate',
  	"version_b5_title" varchar DEFAULT 'M.Tech',
  	"version_b5_italic" varchar DEFAULT 'Eligibility',
  	"version_b6_title" varchar DEFAULT 'Admission criteria',
  	"version_b7_eyebrow" varchar DEFAULT 'Postgraduate',
  	"version_b7_title" varchar DEFAULT 'MBA',
  	"version_b7_italic" varchar DEFAULT 'Eligibility',
  	"version_b8_title" varchar DEFAULT 'Admission criteria',
  	"version__status" "payload"."enum__admissions_eligibility_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_admissions_fee_structure_v_version_b2_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_fee_structure_v_version_b2_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_fee_structure_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_fee_structure_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_fee_structure_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'Fees shown are for AY 2025–26 as published on the official MLRIT admissions page. Convener-quota and management-quota fees are the same for the current academic year. Fees are subject to revision by the Telangana Fee Regulation Committee (TSFRC) / APSCHE.',
  	"version_b2_caption" varchar DEFAULT 'Annual fee structure — AY 2025–26 (Source: mlrit.ac.in/admissions/)',
  	"version_b3_title" varchar DEFAULT 'What the fee covers',
  	"version_b4_title" varchar DEFAULT 'Payment modes',
  	"version_b5_label" varchar DEFAULT 'View fee structure →',
  	"version_b5_href" varchar DEFAULT '/admissions/fees',
  	"version__status" "payload"."enum__admissions_fee_structure_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_campus_cafeteria_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_cafeteria_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'MLRIT runs a central cafeteria and multiple food courts across the campus. Menus rotate weekly and span South Indian, North Indian, Chinese and continental cuisines — at student-friendly prices.',
  	"version_b2_title" varchar DEFAULT 'Highlights',
  	"version__status" "payload"."enum__campus_cafeteria_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  ALTER TABLE "payload"."iqac_overview_mission_points" ADD CONSTRAINT "iqac_overview_mission_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_reports_v_version_links" ADD CONSTRAINT "_iqac_reports_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_reports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_annual_reports_report_list" ADD CONSTRAINT "examinations_annual_reports_report_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_annual_reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_citizen_charter_v_version_service_list" ADD CONSTRAINT "_examinations_citizen_charter_v_version_service_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_citizen_charter_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_coe_v_version_function_list" ADD CONSTRAINT "_examinations_coe_v_version_function_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_coe_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_footer_v_version_useful_links" ADD CONSTRAINT "_site_footer_v_version_useful_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_vision_mission_mission_points" ADD CONSTRAINT "about_vision_mission_mission_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_vision_mission"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."academics_overview_programme_cards" ADD CONSTRAINT "academics_overview_programme_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."academics_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fees_fee_cards" ADD CONSTRAINT "admissions_fees_fee_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fees_v_version_fee_rows" ADD CONSTRAINT "_admissions_fees_v_version_fee_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_placements_stats" ADD CONSTRAINT "admissions_why_mlrit_placements_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_innovation_stats" ADD CONSTRAINT "admissions_why_mlrit_innovation_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_clubs_stats" ADD CONSTRAINT "admissions_why_mlrit_clubs_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_campus_gallery" ADD CONSTRAINT "_admissions_why_mlrit_v_version_campus_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_poster_facts" ADD CONSTRAINT "_admissions_why_mlrit_v_version_poster_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_facilities_cards" ADD CONSTRAINT "_admissions_why_mlrit_v_version_facilities_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_menu" ADD CONSTRAINT "chronicles_overview_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_issue_stories" ADD CONSTRAINT "chronicles_overview_issue_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_lead_body" ADD CONSTRAINT "_chronicles_overview_v_version_lead_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_photo_essay" ADD CONSTRAINT "_chronicles_overview_v_version_photo_essay_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_downloads_form_list" ADD CONSTRAINT "examinations_downloads_form_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_downloads_v_version_calendar_list" ADD CONSTRAINT "_examinations_downloads_v_version_calendar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_downloads_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_pyqs_btech_papers" ADD CONSTRAINT "examinations_pyqs_btech_papers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_pyqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_regulations_document_list" ADD CONSTRAINT "examinations_regulations_document_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_regulations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_timetable_external_timetables" ADD CONSTRAINT "examinations_timetable_external_timetables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_timetable_external"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_composition_v_version_members" ADD CONSTRAINT "_iqac_composition_v_version_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_composition_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_global_certification_cert_cards" ADD CONSTRAINT "placements_global_certification_cert_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_global_certification"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_industry_readiness_branches" ADD CONSTRAINT "placements_industry_readiness_branches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_industry_readiness"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_overview_v_version_reasons" ADD CONSTRAINT "_placements_overview_v_version_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_overview_stats" ADD CONSTRAINT "student_life_overview_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_overview_scholarship_cards" ADD CONSTRAINT "admissions_overview_scholarship_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_overview_v_version_scholarship_cards" ADD CONSTRAINT "_admissions_overview_v_version_scholarship_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_documents" ADD CONSTRAINT "admissions_counselling_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_steps" ADD CONSTRAINT "_admissions_counselling_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_b_category_steps" ADD CONSTRAINT "_admissions_counselling_v_version_b_category_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_support_help_cards" ADD CONSTRAINT "admissions_support_help_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_scholarships_scholarships" ADD CONSTRAINT "admissions_scholarships_scholarships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_scholarships"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_by_degree_v_version_criteria" ADD CONSTRAINT "_admissions_by_degree_v_version_criteria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_by_degree_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_syllabus_v_version_departments" ADD CONSTRAINT "_examinations_syllabus_v_version_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_syllabus_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_alumni_countries" ADD CONSTRAINT "placements_alumni_countries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_alumni"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_internal_governance_leaders" ADD CONSTRAINT "about_internal_governance_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_internal_governance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_research_profile_v_version_browse_links" ADD CONSTRAINT "_site_research_profile_v_version_browse_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_research_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_policies_grievance_levels" ADD CONSTRAINT "admissions_policies_grievance_levels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_policies_v_version_grievance_levels" ADD CONSTRAINT "_admissions_policies_v_version_grievance_levels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_nav_tabs" ADD CONSTRAINT "iqac_nav_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_distinctiveness_intro" ADD CONSTRAINT "iqac_distinctiveness_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_distinctiveness"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_distinctiveness_groups" ADD CONSTRAINT "iqac_distinctiveness_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_distinctiveness"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_distinctiveness_v_version_intro" ADD CONSTRAINT "_iqac_distinctiveness_v_version_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_distinctiveness_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_distinctiveness_v_version_groups" ADD CONSTRAINT "_iqac_distinctiveness_v_version_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_distinctiveness_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_policies_v_version_documents" ADD CONSTRAINT "_iqac_policies_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."student_life_nss_reports_documents" ADD CONSTRAINT "student_life_nss_reports_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."student_life_nss_reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_overview_hero_stats" ADD CONSTRAINT "placements_overview_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_overview_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_overview_hero_recruiters" ADD CONSTRAINT "placements_overview_hero_recruiters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_overview_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_quick_nav_v_version_tabs" ADD CONSTRAINT "_research_quick_nav_v_version_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_projects_stats" ADD CONSTRAINT "research_overview_projects_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_partners" ADD CONSTRAINT "research_overview_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_centres" ADD CONSTRAINT "research_overview_centres_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_policies" ADD CONSTRAINT "research_overview_policies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_publication_years" ADD CONSTRAINT "research_overview_publication_years_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_overview_office_address" ADD CONSTRAINT "research_overview_office_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_facilities_labs" ADD CONSTRAINT "research_facilities_labs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_facilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_ipfc_b1_items" ADD CONSTRAINT "research_ipfc_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_ipfc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_ipfc_b4_items" ADD CONSTRAINT "research_ipfc_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_ipfc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_ipfc_b6_items" ADD CONSTRAINT "research_ipfc_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_ipfc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_consultancy_b2_items" ADD CONSTRAINT "research_consultancy_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_consultancy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_consultancy_b4_items" ADD CONSTRAINT "research_consultancy_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_consultancy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_consultancy_b6_columns" ADD CONSTRAINT "research_consultancy_b6_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_consultancy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_consultancy_b6_rows" ADD CONSTRAINT "research_consultancy_b6_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_consultancy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b2_items" ADD CONSTRAINT "research_policies_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b4_items" ADD CONSTRAINT "research_policies_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b7_columns" ADD CONSTRAINT "research_policies_b7_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b7_rows" ADD CONSTRAINT "research_policies_b7_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b8_columns" ADD CONSTRAINT "research_policies_b8_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b8_rows" ADD CONSTRAINT "research_policies_b8_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b9_columns" ADD CONSTRAINT "research_policies_b9_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b9_rows" ADD CONSTRAINT "research_policies_b9_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_policies_b11_items" ADD CONSTRAINT "research_policies_b11_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b2_items" ADD CONSTRAINT "_research_policies_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b4_items" ADD CONSTRAINT "_research_policies_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b7_columns" ADD CONSTRAINT "_research_policies_v_version_b7_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b7_rows" ADD CONSTRAINT "_research_policies_v_version_b7_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b8_columns" ADD CONSTRAINT "_research_policies_v_version_b8_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b8_rows" ADD CONSTRAINT "_research_policies_v_version_b8_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b9_columns" ADD CONSTRAINT "_research_policies_v_version_b9_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b9_rows" ADD CONSTRAINT "_research_policies_v_version_b9_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_policies_v_version_b11_items" ADD CONSTRAINT "_research_policies_v_version_b11_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_menu_v_version_items" ADD CONSTRAINT "_examinations_menu_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_menu_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_transport_v_version_incharges" ADD CONSTRAINT "_campus_transport_v_version_incharges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_transport_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_transport_v_version_routes" ADD CONSTRAINT "_campus_transport_v_version_routes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_transport_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_activities_activities" ADD CONSTRAINT "clubs_activities_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_memories_v_version_memories" ADD CONSTRAINT "_clubs_memories_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_memories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_came_v_version_facts" ADD CONSTRAINT "_clubs_came_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_came_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_came_v_version_domains" ADD CONSTRAINT "_clubs_came_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_came_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_came_v_version_collection" ADD CONSTRAINT "_clubs_came_v_version_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_came_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_came_v_version_memories" ADD CONSTRAINT "_clubs_came_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_came_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_reels_reels" ADD CONSTRAINT "departments_reels_reels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_reels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_labs_v_version_labs" ADD CONSTRAINT "_departments_labs_v_version_labs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_placements_placement_stats" ADD CONSTRAINT "departments_placements_placement_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_placements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_placements_internship_stats" ADD CONSTRAINT "departments_placements_internship_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_placements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_placements_internships" ADD CONSTRAINT "departments_placements_internships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_placements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_placements_internship_points" ADD CONSTRAINT "departments_placements_internship_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_placements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_mous_mous" ADD CONSTRAINT "departments_mous_mous_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_mous"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_subjects_v_version_subjects" ADD CONSTRAINT "_departments_subjects_v_version_subjects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_subjects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_documents_v_version_regulations" ADD CONSTRAINT "_syllabus_documents_v_version_regulations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_documents_v_version_complete_pdfs" ADD CONSTRAINT "_syllabus_documents_v_version_complete_pdfs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_documents_v_version_fallback_pdfs" ADD CONSTRAINT "_syllabus_documents_v_version_fallback_pdfs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_cse_courses" ADD CONSTRAINT "syllabus_cse_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_cse"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_cse_older_courses" ADD CONSTRAINT "syllabus_cse_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_cse"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_aiml_v_version_courses" ADD CONSTRAINT "_syllabus_aiml_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_aiml_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_aiml_v_version_older_courses" ADD CONSTRAINT "_syllabus_aiml_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_aiml_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_mechanical_courses" ADD CONSTRAINT "syllabus_mechanical_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_mechanical"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_mechanical_older_courses" ADD CONSTRAINT "syllabus_mechanical_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_mechanical"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_composition_people" ADD CONSTRAINT "about_composition_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_composition"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_quick_nav_v_version_tabs" ADD CONSTRAINT "_about_quick_nav_v_version_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_quick_nav_v_version_jump_links" ADD CONSTRAINT "_about_quick_nav_v_version_jump_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b2_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b3_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b4_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b6_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b8_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_eligibility_v_version_b9_items" ADD CONSTRAINT "_admissions_eligibility_v_version_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_eligibility_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fee_structure_v_version_b2_columns" ADD CONSTRAINT "_admissions_fee_structure_v_version_b2_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fee_structure_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fee_structure_v_version_b2_rows" ADD CONSTRAINT "_admissions_fee_structure_v_version_b2_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fee_structure_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fee_structure_v_version_b3_items" ADD CONSTRAINT "_admissions_fee_structure_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fee_structure_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fee_structure_v_version_b4_items" ADD CONSTRAINT "_admissions_fee_structure_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fee_structure_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_cafeteria_v_version_b2_items" ADD CONSTRAINT "_campus_cafeteria_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_cafeteria_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "iqac_overview_mission_points_order_idx" ON "payload"."iqac_overview_mission_points" USING btree ("_order");
  CREATE INDEX "iqac_overview_mission_points_parent_id_idx" ON "payload"."iqac_overview_mission_points" USING btree ("_parent_id");
  CREATE INDEX "_iqac_reports_v_version_links_order_idx" ON "payload"."_iqac_reports_v_version_links" USING btree ("_order");
  CREATE INDEX "_iqac_reports_v_version_links_parent_id_idx" ON "payload"."_iqac_reports_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "examinations_annual_reports_report_list_order_idx" ON "payload"."examinations_annual_reports_report_list" USING btree ("_order");
  CREATE INDEX "examinations_annual_reports_report_list_parent_id_idx" ON "payload"."examinations_annual_reports_report_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_citizen_charter_v_version_service_list_order_idx" ON "payload"."_examinations_citizen_charter_v_version_service_list" USING btree ("_order");
  CREATE INDEX "_examinations_citizen_charter_v_version_service_list_parent_id_idx" ON "payload"."_examinations_citizen_charter_v_version_service_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_coe_v_version_function_list_order_idx" ON "payload"."_examinations_coe_v_version_function_list" USING btree ("_order");
  CREATE INDEX "_examinations_coe_v_version_function_list_parent_id_idx" ON "payload"."_examinations_coe_v_version_function_list" USING btree ("_parent_id");
  CREATE INDEX "_site_footer_v_version_useful_links_order_idx" ON "payload"."_site_footer_v_version_useful_links" USING btree ("_order");
  CREATE INDEX "_site_footer_v_version_useful_links_parent_id_idx" ON "payload"."_site_footer_v_version_useful_links" USING btree ("_parent_id");
  CREATE INDEX "about_vision_mission_mission_points_order_idx" ON "payload"."about_vision_mission_mission_points" USING btree ("_order");
  CREATE INDEX "about_vision_mission_mission_points_parent_id_idx" ON "payload"."about_vision_mission_mission_points" USING btree ("_parent_id");
  CREATE INDEX "academics_overview_programme_cards_order_idx" ON "payload"."academics_overview_programme_cards" USING btree ("_order");
  CREATE INDEX "academics_overview_programme_cards_parent_id_idx" ON "payload"."academics_overview_programme_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_fees_fee_cards_order_idx" ON "payload"."admissions_fees_fee_cards" USING btree ("_order");
  CREATE INDEX "admissions_fees_fee_cards_parent_id_idx" ON "payload"."admissions_fees_fee_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fees_v_version_fee_rows_order_idx" ON "payload"."_admissions_fees_v_version_fee_rows" USING btree ("_order");
  CREATE INDEX "_admissions_fees_v_version_fee_rows_parent_id_idx" ON "payload"."_admissions_fees_v_version_fee_rows" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_placements_stats_order_idx" ON "payload"."admissions_why_mlrit_placements_stats" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_placements_stats_parent_id_idx" ON "payload"."admissions_why_mlrit_placements_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_innovation_stats_order_idx" ON "payload"."admissions_why_mlrit_innovation_stats" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_innovation_stats_parent_id_idx" ON "payload"."admissions_why_mlrit_innovation_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_clubs_stats_order_idx" ON "payload"."admissions_why_mlrit_clubs_stats" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_clubs_stats_parent_id_idx" ON "payload"."admissions_why_mlrit_clubs_stats" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_campus_gallery_order_idx" ON "payload"."_admissions_why_mlrit_v_version_campus_gallery" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_campus_gallery_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_campus_gallery" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_poster_facts_order_idx" ON "payload"."_admissions_why_mlrit_v_version_poster_facts" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_poster_facts_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_poster_facts" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_facilities_cards_order_idx" ON "payload"."_admissions_why_mlrit_v_version_facilities_cards" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_facilities_cards_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_facilities_cards" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_menu_order_idx" ON "payload"."chronicles_overview_menu" USING btree ("_order");
  CREATE INDEX "chronicles_overview_menu_parent_id_idx" ON "payload"."chronicles_overview_menu" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_issue_stories_order_idx" ON "payload"."chronicles_overview_issue_stories" USING btree ("_order");
  CREATE INDEX "chronicles_overview_issue_stories_parent_id_idx" ON "payload"."chronicles_overview_issue_stories" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_lead_body_order_idx" ON "payload"."_chronicles_overview_v_version_lead_body" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_lead_body_parent_id_idx" ON "payload"."_chronicles_overview_v_version_lead_body" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_photo_essay_order_idx" ON "payload"."_chronicles_overview_v_version_photo_essay" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_photo_essay_parent_id_idx" ON "payload"."_chronicles_overview_v_version_photo_essay" USING btree ("_parent_id");
  CREATE INDEX "examinations_downloads_form_list_order_idx" ON "payload"."examinations_downloads_form_list" USING btree ("_order");
  CREATE INDEX "examinations_downloads_form_list_parent_id_idx" ON "payload"."examinations_downloads_form_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_downloads_v_version_calendar_list_order_idx" ON "payload"."_examinations_downloads_v_version_calendar_list" USING btree ("_order");
  CREATE INDEX "_examinations_downloads_v_version_calendar_list_parent_id_idx" ON "payload"."_examinations_downloads_v_version_calendar_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_pyqs_btech_papers_order_idx" ON "payload"."examinations_pyqs_btech_papers" USING btree ("_order");
  CREATE INDEX "examinations_pyqs_btech_papers_parent_id_idx" ON "payload"."examinations_pyqs_btech_papers" USING btree ("_parent_id");
  CREATE INDEX "examinations_regulations_document_list_order_idx" ON "payload"."examinations_regulations_document_list" USING btree ("_order");
  CREATE INDEX "examinations_regulations_document_list_parent_id_idx" ON "payload"."examinations_regulations_document_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_timetable_external_timetables_order_idx" ON "payload"."examinations_timetable_external_timetables" USING btree ("_order");
  CREATE INDEX "examinations_timetable_external_timetables_parent_id_idx" ON "payload"."examinations_timetable_external_timetables" USING btree ("_parent_id");
  CREATE INDEX "_iqac_composition_v_version_members_order_idx" ON "payload"."_iqac_composition_v_version_members" USING btree ("_order");
  CREATE INDEX "_iqac_composition_v_version_members_parent_id_idx" ON "payload"."_iqac_composition_v_version_members" USING btree ("_parent_id");
  CREATE INDEX "placements_global_certification_cert_cards_order_idx" ON "payload"."placements_global_certification_cert_cards" USING btree ("_order");
  CREATE INDEX "placements_global_certification_cert_cards_parent_id_idx" ON "payload"."placements_global_certification_cert_cards" USING btree ("_parent_id");
  CREATE INDEX "placements_industry_readiness_branches_order_idx" ON "payload"."placements_industry_readiness_branches" USING btree ("_order");
  CREATE INDEX "placements_industry_readiness_branches_parent_id_idx" ON "payload"."placements_industry_readiness_branches" USING btree ("_parent_id");
  CREATE INDEX "_placements_overview_v_version_reasons_order_idx" ON "payload"."_placements_overview_v_version_reasons" USING btree ("_order");
  CREATE INDEX "_placements_overview_v_version_reasons_parent_id_idx" ON "payload"."_placements_overview_v_version_reasons" USING btree ("_parent_id");
  CREATE INDEX "student_life_overview_stats_order_idx" ON "payload"."student_life_overview_stats" USING btree ("_order");
  CREATE INDEX "student_life_overview_stats_parent_id_idx" ON "payload"."student_life_overview_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_overview_scholarship_cards_order_idx" ON "payload"."admissions_overview_scholarship_cards" USING btree ("_order");
  CREATE INDEX "admissions_overview_scholarship_cards_parent_id_idx" ON "payload"."admissions_overview_scholarship_cards" USING btree ("_parent_id");
  CREATE INDEX "_admissions_overview_v_version_scholarship_cards_order_idx" ON "payload"."_admissions_overview_v_version_scholarship_cards" USING btree ("_order");
  CREATE INDEX "_admissions_overview_v_version_scholarship_cards_parent_id_idx" ON "payload"."_admissions_overview_v_version_scholarship_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_documents_order_idx" ON "payload"."admissions_counselling_documents" USING btree ("_order");
  CREATE INDEX "admissions_counselling_documents_parent_id_idx" ON "payload"."admissions_counselling_documents" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_steps_order_idx" ON "payload"."_admissions_counselling_v_version_steps" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_steps_parent_id_idx" ON "payload"."_admissions_counselling_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_b_category_steps_order_idx" ON "payload"."_admissions_counselling_v_version_b_category_steps" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_b_category_steps_parent_id_idx" ON "payload"."_admissions_counselling_v_version_b_category_steps" USING btree ("_parent_id");
  CREATE INDEX "admissions_support_help_cards_order_idx" ON "payload"."admissions_support_help_cards" USING btree ("_order");
  CREATE INDEX "admissions_support_help_cards_parent_id_idx" ON "payload"."admissions_support_help_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_scholarships_scholarships_order_idx" ON "payload"."admissions_scholarships_scholarships" USING btree ("_order");
  CREATE INDEX "admissions_scholarships_scholarships_parent_id_idx" ON "payload"."admissions_scholarships_scholarships" USING btree ("_parent_id");
  CREATE INDEX "_admissions_by_degree_v_version_criteria_order_idx" ON "payload"."_admissions_by_degree_v_version_criteria" USING btree ("_order");
  CREATE INDEX "_admissions_by_degree_v_version_criteria_parent_id_idx" ON "payload"."_admissions_by_degree_v_version_criteria" USING btree ("_parent_id");
  CREATE INDEX "_examinations_syllabus_v_version_departments_order_idx" ON "payload"."_examinations_syllabus_v_version_departments" USING btree ("_order");
  CREATE INDEX "_examinations_syllabus_v_version_departments_parent_id_idx" ON "payload"."_examinations_syllabus_v_version_departments" USING btree ("_parent_id");
  CREATE INDEX "placements_alumni_countries_order_idx" ON "payload"."placements_alumni_countries" USING btree ("_order");
  CREATE INDEX "placements_alumni_countries_parent_id_idx" ON "payload"."placements_alumni_countries" USING btree ("_parent_id");
  CREATE INDEX "about_internal_governance_leaders_order_idx" ON "payload"."about_internal_governance_leaders" USING btree ("_order");
  CREATE INDEX "about_internal_governance_leaders_parent_id_idx" ON "payload"."about_internal_governance_leaders" USING btree ("_parent_id");
  CREATE INDEX "_site_research_profile_v_version_browse_links_order_idx" ON "payload"."_site_research_profile_v_version_browse_links" USING btree ("_order");
  CREATE INDEX "_site_research_profile_v_version_browse_links_parent_id_idx" ON "payload"."_site_research_profile_v_version_browse_links" USING btree ("_parent_id");
  CREATE INDEX "admissions_policies_grievance_levels_order_idx" ON "payload"."admissions_policies_grievance_levels" USING btree ("_order");
  CREATE INDEX "admissions_policies_grievance_levels_parent_id_idx" ON "payload"."admissions_policies_grievance_levels" USING btree ("_parent_id");
  CREATE INDEX "_admissions_policies_v_version_grievance_levels_order_idx" ON "payload"."_admissions_policies_v_version_grievance_levels" USING btree ("_order");
  CREATE INDEX "_admissions_policies_v_version_grievance_levels_parent_id_idx" ON "payload"."_admissions_policies_v_version_grievance_levels" USING btree ("_parent_id");
  CREATE INDEX "iqac_nav_tabs_order_idx" ON "payload"."iqac_nav_tabs" USING btree ("_order");
  CREATE INDEX "iqac_nav_tabs_parent_id_idx" ON "payload"."iqac_nav_tabs" USING btree ("_parent_id");
  CREATE INDEX "iqac_nav__status_idx" ON "payload"."iqac_nav" USING btree ("_status");
  CREATE INDEX "iqac_distinctiveness_intro_order_idx" ON "payload"."iqac_distinctiveness_intro" USING btree ("_order");
  CREATE INDEX "iqac_distinctiveness_intro_parent_id_idx" ON "payload"."iqac_distinctiveness_intro" USING btree ("_parent_id");
  CREATE INDEX "iqac_distinctiveness_groups_order_idx" ON "payload"."iqac_distinctiveness_groups" USING btree ("_order");
  CREATE INDEX "iqac_distinctiveness_groups_parent_id_idx" ON "payload"."iqac_distinctiveness_groups" USING btree ("_parent_id");
  CREATE INDEX "iqac_distinctiveness__status_idx" ON "payload"."iqac_distinctiveness" USING btree ("_status");
  CREATE INDEX "_iqac_distinctiveness_v_version_intro_order_idx" ON "payload"."_iqac_distinctiveness_v_version_intro" USING btree ("_order");
  CREATE INDEX "_iqac_distinctiveness_v_version_intro_parent_id_idx" ON "payload"."_iqac_distinctiveness_v_version_intro" USING btree ("_parent_id");
  CREATE INDEX "_iqac_distinctiveness_v_version_groups_order_idx" ON "payload"."_iqac_distinctiveness_v_version_groups" USING btree ("_order");
  CREATE INDEX "_iqac_distinctiveness_v_version_groups_parent_id_idx" ON "payload"."_iqac_distinctiveness_v_version_groups" USING btree ("_parent_id");
  CREATE INDEX "_iqac_distinctiveness_v_version_version__status_idx" ON "payload"."_iqac_distinctiveness_v" USING btree ("version__status");
  CREATE INDEX "_iqac_distinctiveness_v_created_at_idx" ON "payload"."_iqac_distinctiveness_v" USING btree ("created_at");
  CREATE INDEX "_iqac_distinctiveness_v_updated_at_idx" ON "payload"."_iqac_distinctiveness_v" USING btree ("updated_at");
  CREATE INDEX "_iqac_distinctiveness_v_latest_idx" ON "payload"."_iqac_distinctiveness_v" USING btree ("latest");
  CREATE INDEX "_iqac_policies_v_version_documents_order_idx" ON "payload"."_iqac_policies_v_version_documents" USING btree ("_order");
  CREATE INDEX "_iqac_policies_v_version_documents_parent_id_idx" ON "payload"."_iqac_policies_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_iqac_policies_v_version_version__status_idx" ON "payload"."_iqac_policies_v" USING btree ("version__status");
  CREATE INDEX "_iqac_policies_v_created_at_idx" ON "payload"."_iqac_policies_v" USING btree ("created_at");
  CREATE INDEX "_iqac_policies_v_updated_at_idx" ON "payload"."_iqac_policies_v" USING btree ("updated_at");
  CREATE INDEX "_iqac_policies_v_latest_idx" ON "payload"."_iqac_policies_v" USING btree ("latest");
  CREATE INDEX "student_life_nss_reports_documents_order_idx" ON "payload"."student_life_nss_reports_documents" USING btree ("_order");
  CREATE INDEX "student_life_nss_reports_documents_parent_id_idx" ON "payload"."student_life_nss_reports_documents" USING btree ("_parent_id");
  CREATE INDEX "student_life_nss_reports__status_idx" ON "payload"."student_life_nss_reports" USING btree ("_status");
  CREATE INDEX "placements_overview_hero_stats_order_idx" ON "payload"."placements_overview_hero_stats" USING btree ("_order");
  CREATE INDEX "placements_overview_hero_stats_parent_id_idx" ON "payload"."placements_overview_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "placements_overview_hero_recruiters_order_idx" ON "payload"."placements_overview_hero_recruiters" USING btree ("_order");
  CREATE INDEX "placements_overview_hero_recruiters_parent_id_idx" ON "payload"."placements_overview_hero_recruiters" USING btree ("_parent_id");
  CREATE INDEX "placements_overview_hero__status_idx" ON "payload"."placements_overview_hero" USING btree ("_status");
  CREATE INDEX "_research_quick_nav_v_version_tabs_order_idx" ON "payload"."_research_quick_nav_v_version_tabs" USING btree ("_order");
  CREATE INDEX "_research_quick_nav_v_version_tabs_parent_id_idx" ON "payload"."_research_quick_nav_v_version_tabs" USING btree ("_parent_id");
  CREATE INDEX "_research_quick_nav_v_version_version__status_idx" ON "payload"."_research_quick_nav_v" USING btree ("version__status");
  CREATE INDEX "_research_quick_nav_v_created_at_idx" ON "payload"."_research_quick_nav_v" USING btree ("created_at");
  CREATE INDEX "_research_quick_nav_v_updated_at_idx" ON "payload"."_research_quick_nav_v" USING btree ("updated_at");
  CREATE INDEX "_research_quick_nav_v_latest_idx" ON "payload"."_research_quick_nav_v" USING btree ("latest");
  CREATE INDEX "research_overview_projects_stats_order_idx" ON "payload"."research_overview_projects_stats" USING btree ("_order");
  CREATE INDEX "research_overview_projects_stats_parent_id_idx" ON "payload"."research_overview_projects_stats" USING btree ("_parent_id");
  CREATE INDEX "research_overview_partners_order_idx" ON "payload"."research_overview_partners" USING btree ("_order");
  CREATE INDEX "research_overview_partners_parent_id_idx" ON "payload"."research_overview_partners" USING btree ("_parent_id");
  CREATE INDEX "research_overview_centres_order_idx" ON "payload"."research_overview_centres" USING btree ("_order");
  CREATE INDEX "research_overview_centres_parent_id_idx" ON "payload"."research_overview_centres" USING btree ("_parent_id");
  CREATE INDEX "research_overview_policies_order_idx" ON "payload"."research_overview_policies" USING btree ("_order");
  CREATE INDEX "research_overview_policies_parent_id_idx" ON "payload"."research_overview_policies" USING btree ("_parent_id");
  CREATE INDEX "research_overview_publication_years_order_idx" ON "payload"."research_overview_publication_years" USING btree ("_order");
  CREATE INDEX "research_overview_publication_years_parent_id_idx" ON "payload"."research_overview_publication_years" USING btree ("_parent_id");
  CREATE INDEX "research_overview_office_address_order_idx" ON "payload"."research_overview_office_address" USING btree ("_order");
  CREATE INDEX "research_overview_office_address_parent_id_idx" ON "payload"."research_overview_office_address" USING btree ("_parent_id");
  CREATE INDEX "research_overview__status_idx" ON "payload"."research_overview" USING btree ("_status");
  CREATE INDEX "research_facilities_labs_order_idx" ON "payload"."research_facilities_labs" USING btree ("_order");
  CREATE INDEX "research_facilities_labs_parent_id_idx" ON "payload"."research_facilities_labs" USING btree ("_parent_id");
  CREATE INDEX "research_facilities__status_idx" ON "payload"."research_facilities" USING btree ("_status");
  CREATE INDEX "research_ipfc_b1_items_order_idx" ON "payload"."research_ipfc_b1_items" USING btree ("_order");
  CREATE INDEX "research_ipfc_b1_items_parent_id_idx" ON "payload"."research_ipfc_b1_items" USING btree ("_parent_id");
  CREATE INDEX "research_ipfc_b4_items_order_idx" ON "payload"."research_ipfc_b4_items" USING btree ("_order");
  CREATE INDEX "research_ipfc_b4_items_parent_id_idx" ON "payload"."research_ipfc_b4_items" USING btree ("_parent_id");
  CREATE INDEX "research_ipfc_b6_items_order_idx" ON "payload"."research_ipfc_b6_items" USING btree ("_order");
  CREATE INDEX "research_ipfc_b6_items_parent_id_idx" ON "payload"."research_ipfc_b6_items" USING btree ("_parent_id");
  CREATE INDEX "research_ipfc__status_idx" ON "payload"."research_ipfc" USING btree ("_status");
  CREATE INDEX "research_consultancy_b2_items_order_idx" ON "payload"."research_consultancy_b2_items" USING btree ("_order");
  CREATE INDEX "research_consultancy_b2_items_parent_id_idx" ON "payload"."research_consultancy_b2_items" USING btree ("_parent_id");
  CREATE INDEX "research_consultancy_b4_items_order_idx" ON "payload"."research_consultancy_b4_items" USING btree ("_order");
  CREATE INDEX "research_consultancy_b4_items_parent_id_idx" ON "payload"."research_consultancy_b4_items" USING btree ("_parent_id");
  CREATE INDEX "research_consultancy_b6_columns_order_idx" ON "payload"."research_consultancy_b6_columns" USING btree ("_order");
  CREATE INDEX "research_consultancy_b6_columns_parent_id_idx" ON "payload"."research_consultancy_b6_columns" USING btree ("_parent_id");
  CREATE INDEX "research_consultancy_b6_rows_order_idx" ON "payload"."research_consultancy_b6_rows" USING btree ("_order");
  CREATE INDEX "research_consultancy_b6_rows_parent_id_idx" ON "payload"."research_consultancy_b6_rows" USING btree ("_parent_id");
  CREATE INDEX "research_consultancy__status_idx" ON "payload"."research_consultancy" USING btree ("_status");
  CREATE INDEX "research_policies_b2_items_order_idx" ON "payload"."research_policies_b2_items" USING btree ("_order");
  CREATE INDEX "research_policies_b2_items_parent_id_idx" ON "payload"."research_policies_b2_items" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b4_items_order_idx" ON "payload"."research_policies_b4_items" USING btree ("_order");
  CREATE INDEX "research_policies_b4_items_parent_id_idx" ON "payload"."research_policies_b4_items" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b7_columns_order_idx" ON "payload"."research_policies_b7_columns" USING btree ("_order");
  CREATE INDEX "research_policies_b7_columns_parent_id_idx" ON "payload"."research_policies_b7_columns" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b7_rows_order_idx" ON "payload"."research_policies_b7_rows" USING btree ("_order");
  CREATE INDEX "research_policies_b7_rows_parent_id_idx" ON "payload"."research_policies_b7_rows" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b8_columns_order_idx" ON "payload"."research_policies_b8_columns" USING btree ("_order");
  CREATE INDEX "research_policies_b8_columns_parent_id_idx" ON "payload"."research_policies_b8_columns" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b8_rows_order_idx" ON "payload"."research_policies_b8_rows" USING btree ("_order");
  CREATE INDEX "research_policies_b8_rows_parent_id_idx" ON "payload"."research_policies_b8_rows" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b9_columns_order_idx" ON "payload"."research_policies_b9_columns" USING btree ("_order");
  CREATE INDEX "research_policies_b9_columns_parent_id_idx" ON "payload"."research_policies_b9_columns" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b9_rows_order_idx" ON "payload"."research_policies_b9_rows" USING btree ("_order");
  CREATE INDEX "research_policies_b9_rows_parent_id_idx" ON "payload"."research_policies_b9_rows" USING btree ("_parent_id");
  CREATE INDEX "research_policies_b11_items_order_idx" ON "payload"."research_policies_b11_items" USING btree ("_order");
  CREATE INDEX "research_policies_b11_items_parent_id_idx" ON "payload"."research_policies_b11_items" USING btree ("_parent_id");
  CREATE INDEX "research_policies__status_idx" ON "payload"."research_policies" USING btree ("_status");
  CREATE INDEX "_research_policies_v_version_b2_items_order_idx" ON "payload"."_research_policies_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b2_items_parent_id_idx" ON "payload"."_research_policies_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b4_items_order_idx" ON "payload"."_research_policies_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b4_items_parent_id_idx" ON "payload"."_research_policies_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b7_columns_order_idx" ON "payload"."_research_policies_v_version_b7_columns" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b7_columns_parent_id_idx" ON "payload"."_research_policies_v_version_b7_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b7_rows_order_idx" ON "payload"."_research_policies_v_version_b7_rows" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b7_rows_parent_id_idx" ON "payload"."_research_policies_v_version_b7_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b8_columns_order_idx" ON "payload"."_research_policies_v_version_b8_columns" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b8_columns_parent_id_idx" ON "payload"."_research_policies_v_version_b8_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b8_rows_order_idx" ON "payload"."_research_policies_v_version_b8_rows" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b8_rows_parent_id_idx" ON "payload"."_research_policies_v_version_b8_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b9_columns_order_idx" ON "payload"."_research_policies_v_version_b9_columns" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b9_columns_parent_id_idx" ON "payload"."_research_policies_v_version_b9_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b9_rows_order_idx" ON "payload"."_research_policies_v_version_b9_rows" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b9_rows_parent_id_idx" ON "payload"."_research_policies_v_version_b9_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_b11_items_order_idx" ON "payload"."_research_policies_v_version_b11_items" USING btree ("_order");
  CREATE INDEX "_research_policies_v_version_b11_items_parent_id_idx" ON "payload"."_research_policies_v_version_b11_items" USING btree ("_parent_id");
  CREATE INDEX "_research_policies_v_version_version__status_idx" ON "payload"."_research_policies_v" USING btree ("version__status");
  CREATE INDEX "_research_policies_v_created_at_idx" ON "payload"."_research_policies_v" USING btree ("created_at");
  CREATE INDEX "_research_policies_v_updated_at_idx" ON "payload"."_research_policies_v" USING btree ("updated_at");
  CREATE INDEX "_research_policies_v_latest_idx" ON "payload"."_research_policies_v" USING btree ("latest");
  CREATE INDEX "_examinations_menu_v_version_items_order_idx" ON "payload"."_examinations_menu_v_version_items" USING btree ("_order");
  CREATE INDEX "_examinations_menu_v_version_items_parent_id_idx" ON "payload"."_examinations_menu_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_examinations_menu_v_version_version__status_idx" ON "payload"."_examinations_menu_v" USING btree ("version__status");
  CREATE INDEX "_examinations_menu_v_created_at_idx" ON "payload"."_examinations_menu_v" USING btree ("created_at");
  CREATE INDEX "_examinations_menu_v_updated_at_idx" ON "payload"."_examinations_menu_v" USING btree ("updated_at");
  CREATE INDEX "_examinations_menu_v_latest_idx" ON "payload"."_examinations_menu_v" USING btree ("latest");
  CREATE INDEX "_campus_transport_v_version_incharges_order_idx" ON "payload"."_campus_transport_v_version_incharges" USING btree ("_order");
  CREATE INDEX "_campus_transport_v_version_incharges_parent_id_idx" ON "payload"."_campus_transport_v_version_incharges" USING btree ("_parent_id");
  CREATE INDEX "_campus_transport_v_version_routes_order_idx" ON "payload"."_campus_transport_v_version_routes" USING btree ("_order");
  CREATE INDEX "_campus_transport_v_version_routes_parent_id_idx" ON "payload"."_campus_transport_v_version_routes" USING btree ("_parent_id");
  CREATE INDEX "_campus_transport_v_version_version__status_idx" ON "payload"."_campus_transport_v" USING btree ("version__status");
  CREATE INDEX "_campus_transport_v_created_at_idx" ON "payload"."_campus_transport_v" USING btree ("created_at");
  CREATE INDEX "_campus_transport_v_updated_at_idx" ON "payload"."_campus_transport_v" USING btree ("updated_at");
  CREATE INDEX "_campus_transport_v_latest_idx" ON "payload"."_campus_transport_v" USING btree ("latest");
  CREATE INDEX "clubs_activities_activities_order_idx" ON "payload"."clubs_activities_activities" USING btree ("_order");
  CREATE INDEX "clubs_activities_activities_parent_id_idx" ON "payload"."clubs_activities_activities" USING btree ("_parent_id");
  CREATE INDEX "clubs_activities__status_idx" ON "payload"."clubs_activities" USING btree ("_status");
  CREATE INDEX "_clubs_memories_v_version_memories_order_idx" ON "payload"."_clubs_memories_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_memories_v_version_memories_parent_id_idx" ON "payload"."_clubs_memories_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_memories_v_version_version__status_idx" ON "payload"."_clubs_memories_v" USING btree ("version__status");
  CREATE INDEX "_clubs_memories_v_created_at_idx" ON "payload"."_clubs_memories_v" USING btree ("created_at");
  CREATE INDEX "_clubs_memories_v_updated_at_idx" ON "payload"."_clubs_memories_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_memories_v_latest_idx" ON "payload"."_clubs_memories_v" USING btree ("latest");
  CREATE INDEX "_clubs_came_v_version_facts_order_idx" ON "payload"."_clubs_came_v_version_facts" USING btree ("_order");
  CREATE INDEX "_clubs_came_v_version_facts_parent_id_idx" ON "payload"."_clubs_came_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_came_v_version_domains_order_idx" ON "payload"."_clubs_came_v_version_domains" USING btree ("_order");
  CREATE INDEX "_clubs_came_v_version_domains_parent_id_idx" ON "payload"."_clubs_came_v_version_domains" USING btree ("_parent_id");
  CREATE INDEX "_clubs_came_v_version_collection_order_idx" ON "payload"."_clubs_came_v_version_collection" USING btree ("_order");
  CREATE INDEX "_clubs_came_v_version_collection_parent_id_idx" ON "payload"."_clubs_came_v_version_collection" USING btree ("_parent_id");
  CREATE INDEX "_clubs_came_v_version_memories_order_idx" ON "payload"."_clubs_came_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_came_v_version_memories_parent_id_idx" ON "payload"."_clubs_came_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_came_v_version_version__status_idx" ON "payload"."_clubs_came_v" USING btree ("version__status");
  CREATE INDEX "_clubs_came_v_created_at_idx" ON "payload"."_clubs_came_v" USING btree ("created_at");
  CREATE INDEX "_clubs_came_v_updated_at_idx" ON "payload"."_clubs_came_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_came_v_latest_idx" ON "payload"."_clubs_came_v" USING btree ("latest");
  CREATE INDEX "departments_reels_reels_order_idx" ON "payload"."departments_reels_reels" USING btree ("_order");
  CREATE INDEX "departments_reels_reels_parent_id_idx" ON "payload"."departments_reels_reels" USING btree ("_parent_id");
  CREATE INDEX "departments_reels__status_idx" ON "payload"."departments_reels" USING btree ("_status");
  CREATE INDEX "_departments_labs_v_version_labs_order_idx" ON "payload"."_departments_labs_v_version_labs" USING btree ("_order");
  CREATE INDEX "_departments_labs_v_version_labs_parent_id_idx" ON "payload"."_departments_labs_v_version_labs" USING btree ("_parent_id");
  CREATE INDEX "_departments_labs_v_version_version__status_idx" ON "payload"."_departments_labs_v" USING btree ("version__status");
  CREATE INDEX "_departments_labs_v_created_at_idx" ON "payload"."_departments_labs_v" USING btree ("created_at");
  CREATE INDEX "_departments_labs_v_updated_at_idx" ON "payload"."_departments_labs_v" USING btree ("updated_at");
  CREATE INDEX "_departments_labs_v_latest_idx" ON "payload"."_departments_labs_v" USING btree ("latest");
  CREATE INDEX "departments_placements_placement_stats_order_idx" ON "payload"."departments_placements_placement_stats" USING btree ("_order");
  CREATE INDEX "departments_placements_placement_stats_parent_id_idx" ON "payload"."departments_placements_placement_stats" USING btree ("_parent_id");
  CREATE INDEX "departments_placements_internship_stats_order_idx" ON "payload"."departments_placements_internship_stats" USING btree ("_order");
  CREATE INDEX "departments_placements_internship_stats_parent_id_idx" ON "payload"."departments_placements_internship_stats" USING btree ("_parent_id");
  CREATE INDEX "departments_placements_internships_order_idx" ON "payload"."departments_placements_internships" USING btree ("_order");
  CREATE INDEX "departments_placements_internships_parent_id_idx" ON "payload"."departments_placements_internships" USING btree ("_parent_id");
  CREATE INDEX "departments_placements_internship_points_order_idx" ON "payload"."departments_placements_internship_points" USING btree ("_order");
  CREATE INDEX "departments_placements_internship_points_parent_id_idx" ON "payload"."departments_placements_internship_points" USING btree ("_parent_id");
  CREATE INDEX "departments_placements__status_idx" ON "payload"."departments_placements" USING btree ("_status");
  CREATE INDEX "departments_mous_mous_order_idx" ON "payload"."departments_mous_mous" USING btree ("_order");
  CREATE INDEX "departments_mous_mous_parent_id_idx" ON "payload"."departments_mous_mous" USING btree ("_parent_id");
  CREATE INDEX "departments_mous__status_idx" ON "payload"."departments_mous" USING btree ("_status");
  CREATE INDEX "_departments_subjects_v_version_subjects_order_idx" ON "payload"."_departments_subjects_v_version_subjects" USING btree ("_order");
  CREATE INDEX "_departments_subjects_v_version_subjects_parent_id_idx" ON "payload"."_departments_subjects_v_version_subjects" USING btree ("_parent_id");
  CREATE INDEX "_departments_subjects_v_version_version__status_idx" ON "payload"."_departments_subjects_v" USING btree ("version__status");
  CREATE INDEX "_departments_subjects_v_created_at_idx" ON "payload"."_departments_subjects_v" USING btree ("created_at");
  CREATE INDEX "_departments_subjects_v_updated_at_idx" ON "payload"."_departments_subjects_v" USING btree ("updated_at");
  CREATE INDEX "_departments_subjects_v_latest_idx" ON "payload"."_departments_subjects_v" USING btree ("latest");
  CREATE INDEX "_syllabus_documents_v_version_regulations_order_idx" ON "payload"."_syllabus_documents_v_version_regulations" USING btree ("_order");
  CREATE INDEX "_syllabus_documents_v_version_regulations_parent_id_idx" ON "payload"."_syllabus_documents_v_version_regulations" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_documents_v_version_complete_pdfs_order_idx" ON "payload"."_syllabus_documents_v_version_complete_pdfs" USING btree ("_order");
  CREATE INDEX "_syllabus_documents_v_version_complete_pdfs_parent_id_idx" ON "payload"."_syllabus_documents_v_version_complete_pdfs" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_documents_v_version_fallback_pdfs_order_idx" ON "payload"."_syllabus_documents_v_version_fallback_pdfs" USING btree ("_order");
  CREATE INDEX "_syllabus_documents_v_version_fallback_pdfs_parent_id_idx" ON "payload"."_syllabus_documents_v_version_fallback_pdfs" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_documents_v_version_version__status_idx" ON "payload"."_syllabus_documents_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_documents_v_created_at_idx" ON "payload"."_syllabus_documents_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_documents_v_updated_at_idx" ON "payload"."_syllabus_documents_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_documents_v_latest_idx" ON "payload"."_syllabus_documents_v" USING btree ("latest");
  CREATE INDEX "syllabus_cse_courses_order_idx" ON "payload"."syllabus_cse_courses" USING btree ("_order");
  CREATE INDEX "syllabus_cse_courses_parent_id_idx" ON "payload"."syllabus_cse_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_cse_older_courses_order_idx" ON "payload"."syllabus_cse_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_cse_older_courses_parent_id_idx" ON "payload"."syllabus_cse_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_cse__status_idx" ON "payload"."syllabus_cse" USING btree ("_status");
  CREATE INDEX "_syllabus_aiml_v_version_courses_order_idx" ON "payload"."_syllabus_aiml_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_aiml_v_version_courses_parent_id_idx" ON "payload"."_syllabus_aiml_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_aiml_v_version_older_courses_order_idx" ON "payload"."_syllabus_aiml_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_aiml_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_aiml_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_aiml_v_version_version__status_idx" ON "payload"."_syllabus_aiml_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_aiml_v_created_at_idx" ON "payload"."_syllabus_aiml_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_aiml_v_updated_at_idx" ON "payload"."_syllabus_aiml_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_aiml_v_latest_idx" ON "payload"."_syllabus_aiml_v" USING btree ("latest");
  CREATE INDEX "syllabus_mechanical_courses_order_idx" ON "payload"."syllabus_mechanical_courses" USING btree ("_order");
  CREATE INDEX "syllabus_mechanical_courses_parent_id_idx" ON "payload"."syllabus_mechanical_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_mechanical_older_courses_order_idx" ON "payload"."syllabus_mechanical_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_mechanical_older_courses_parent_id_idx" ON "payload"."syllabus_mechanical_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_mechanical__status_idx" ON "payload"."syllabus_mechanical" USING btree ("_status");
  CREATE INDEX "about_composition_people_order_idx" ON "payload"."about_composition_people" USING btree ("_order");
  CREATE INDEX "about_composition_people_parent_id_idx" ON "payload"."about_composition_people" USING btree ("_parent_id");
  CREATE INDEX "about_composition__status_idx" ON "payload"."about_composition" USING btree ("_status");
  CREATE INDEX "_about_quick_nav_v_version_tabs_order_idx" ON "payload"."_about_quick_nav_v_version_tabs" USING btree ("_order");
  CREATE INDEX "_about_quick_nav_v_version_tabs_parent_id_idx" ON "payload"."_about_quick_nav_v_version_tabs" USING btree ("_parent_id");
  CREATE INDEX "_about_quick_nav_v_version_jump_links_order_idx" ON "payload"."_about_quick_nav_v_version_jump_links" USING btree ("_order");
  CREATE INDEX "_about_quick_nav_v_version_jump_links_parent_id_idx" ON "payload"."_about_quick_nav_v_version_jump_links" USING btree ("_parent_id");
  CREATE INDEX "_about_quick_nav_v_version_version__status_idx" ON "payload"."_about_quick_nav_v" USING btree ("version__status");
  CREATE INDEX "_about_quick_nav_v_created_at_idx" ON "payload"."_about_quick_nav_v" USING btree ("created_at");
  CREATE INDEX "_about_quick_nav_v_updated_at_idx" ON "payload"."_about_quick_nav_v" USING btree ("updated_at");
  CREATE INDEX "_about_quick_nav_v_latest_idx" ON "payload"."_about_quick_nav_v" USING btree ("latest");
  CREATE INDEX "about_messages_principal__status_idx" ON "payload"."about_messages_principal" USING btree ("_status");
  CREATE INDEX "_admissions_eligibility_v_version_b2_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b2_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_b3_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b3_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_b4_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b4_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_b6_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b6_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b6_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b6_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_b8_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b8_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b8_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b8_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_b9_items_order_idx" ON "payload"."_admissions_eligibility_v_version_b9_items" USING btree ("_order");
  CREATE INDEX "_admissions_eligibility_v_version_b9_items_parent_id_idx" ON "payload"."_admissions_eligibility_v_version_b9_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_eligibility_v_version_version__status_idx" ON "payload"."_admissions_eligibility_v" USING btree ("version__status");
  CREATE INDEX "_admissions_eligibility_v_created_at_idx" ON "payload"."_admissions_eligibility_v" USING btree ("created_at");
  CREATE INDEX "_admissions_eligibility_v_updated_at_idx" ON "payload"."_admissions_eligibility_v" USING btree ("updated_at");
  CREATE INDEX "_admissions_eligibility_v_latest_idx" ON "payload"."_admissions_eligibility_v" USING btree ("latest");
  CREATE INDEX "_admissions_fee_structure_v_version_b2_columns_order_idx" ON "payload"."_admissions_fee_structure_v_version_b2_columns" USING btree ("_order");
  CREATE INDEX "_admissions_fee_structure_v_version_b2_columns_parent_id_idx" ON "payload"."_admissions_fee_structure_v_version_b2_columns" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fee_structure_v_version_b2_rows_order_idx" ON "payload"."_admissions_fee_structure_v_version_b2_rows" USING btree ("_order");
  CREATE INDEX "_admissions_fee_structure_v_version_b2_rows_parent_id_idx" ON "payload"."_admissions_fee_structure_v_version_b2_rows" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fee_structure_v_version_b3_items_order_idx" ON "payload"."_admissions_fee_structure_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_admissions_fee_structure_v_version_b3_items_parent_id_idx" ON "payload"."_admissions_fee_structure_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fee_structure_v_version_b4_items_order_idx" ON "payload"."_admissions_fee_structure_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_admissions_fee_structure_v_version_b4_items_parent_id_idx" ON "payload"."_admissions_fee_structure_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fee_structure_v_version_version__status_idx" ON "payload"."_admissions_fee_structure_v" USING btree ("version__status");
  CREATE INDEX "_admissions_fee_structure_v_created_at_idx" ON "payload"."_admissions_fee_structure_v" USING btree ("created_at");
  CREATE INDEX "_admissions_fee_structure_v_updated_at_idx" ON "payload"."_admissions_fee_structure_v" USING btree ("updated_at");
  CREATE INDEX "_admissions_fee_structure_v_latest_idx" ON "payload"."_admissions_fee_structure_v" USING btree ("latest");
  CREATE INDEX "_campus_cafeteria_v_version_b2_items_order_idx" ON "payload"."_campus_cafeteria_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_campus_cafeteria_v_version_b2_items_parent_id_idx" ON "payload"."_campus_cafeteria_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_cafeteria_v_version_version__status_idx" ON "payload"."_campus_cafeteria_v" USING btree ("version__status");
  CREATE INDEX "_campus_cafeteria_v_created_at_idx" ON "payload"."_campus_cafeteria_v" USING btree ("created_at");
  CREATE INDEX "_campus_cafeteria_v_updated_at_idx" ON "payload"."_campus_cafeteria_v" USING btree ("updated_at");
  CREATE INDEX "_campus_cafeteria_v_latest_idx" ON "payload"."_campus_cafeteria_v" USING btree ("latest");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."iqac_overview_mission_points" CASCADE;
  DROP TABLE "payload"."_iqac_reports_v_version_links" CASCADE;
  DROP TABLE "payload"."examinations_annual_reports_report_list" CASCADE;
  DROP TABLE "payload"."_examinations_citizen_charter_v_version_service_list" CASCADE;
  DROP TABLE "payload"."_examinations_coe_v_version_function_list" CASCADE;
  DROP TABLE "payload"."_site_footer_v_version_useful_links" CASCADE;
  DROP TABLE "payload"."about_vision_mission_mission_points" CASCADE;
  DROP TABLE "payload"."academics_overview_programme_cards" CASCADE;
  DROP TABLE "payload"."admissions_fees_fee_cards" CASCADE;
  DROP TABLE "payload"."_admissions_fees_v_version_fee_rows" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_placements_stats" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_innovation_stats" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_clubs_stats" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_campus_gallery" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_poster_facts" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_facilities_cards" CASCADE;
  DROP TABLE "payload"."chronicles_overview_menu" CASCADE;
  DROP TABLE "payload"."chronicles_overview_issue_stories" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_lead_body" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_photo_essay" CASCADE;
  DROP TABLE "payload"."examinations_downloads_form_list" CASCADE;
  DROP TABLE "payload"."_examinations_downloads_v_version_calendar_list" CASCADE;
  DROP TABLE "payload"."examinations_pyqs_btech_papers" CASCADE;
  DROP TABLE "payload"."examinations_regulations_document_list" CASCADE;
  DROP TABLE "payload"."examinations_timetable_external_timetables" CASCADE;
  DROP TABLE "payload"."_iqac_composition_v_version_members" CASCADE;
  DROP TABLE "payload"."placements_global_certification_cert_cards" CASCADE;
  DROP TABLE "payload"."placements_industry_readiness_branches" CASCADE;
  DROP TABLE "payload"."_placements_overview_v_version_reasons" CASCADE;
  DROP TABLE "payload"."student_life_overview_stats" CASCADE;
  DROP TABLE "payload"."admissions_overview_scholarship_cards" CASCADE;
  DROP TABLE "payload"."_admissions_overview_v_version_scholarship_cards" CASCADE;
  DROP TABLE "payload"."admissions_counselling_documents" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_steps" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_b_category_steps" CASCADE;
  DROP TABLE "payload"."admissions_support_help_cards" CASCADE;
  DROP TABLE "payload"."admissions_scholarships_scholarships" CASCADE;
  DROP TABLE "payload"."_admissions_by_degree_v_version_criteria" CASCADE;
  DROP TABLE "payload"."_examinations_syllabus_v_version_departments" CASCADE;
  DROP TABLE "payload"."placements_alumni_countries" CASCADE;
  DROP TABLE "payload"."about_internal_governance_leaders" CASCADE;
  DROP TABLE "payload"."_site_research_profile_v_version_browse_links" CASCADE;
  DROP TABLE "payload"."admissions_policies_grievance_levels" CASCADE;
  DROP TABLE "payload"."_admissions_policies_v_version_grievance_levels" CASCADE;
  DROP TABLE "payload"."iqac_nav_tabs" CASCADE;
  DROP TABLE "payload"."iqac_nav" CASCADE;
  DROP TABLE "payload"."iqac_distinctiveness_intro" CASCADE;
  DROP TABLE "payload"."iqac_distinctiveness_groups" CASCADE;
  DROP TABLE "payload"."iqac_distinctiveness" CASCADE;
  DROP TABLE "payload"."_iqac_distinctiveness_v_version_intro" CASCADE;
  DROP TABLE "payload"."_iqac_distinctiveness_v_version_groups" CASCADE;
  DROP TABLE "payload"."_iqac_distinctiveness_v" CASCADE;
  DROP TABLE "payload"."_iqac_policies_v_version_documents" CASCADE;
  DROP TABLE "payload"."_iqac_policies_v" CASCADE;
  DROP TABLE "payload"."student_life_nss_reports_documents" CASCADE;
  DROP TABLE "payload"."student_life_nss_reports" CASCADE;
  DROP TABLE "payload"."placements_overview_hero_stats" CASCADE;
  DROP TABLE "payload"."placements_overview_hero_recruiters" CASCADE;
  DROP TABLE "payload"."placements_overview_hero" CASCADE;
  DROP TABLE "payload"."_research_quick_nav_v_version_tabs" CASCADE;
  DROP TABLE "payload"."_research_quick_nav_v" CASCADE;
  DROP TABLE "payload"."research_overview_projects_stats" CASCADE;
  DROP TABLE "payload"."research_overview_partners" CASCADE;
  DROP TABLE "payload"."research_overview_centres" CASCADE;
  DROP TABLE "payload"."research_overview_policies" CASCADE;
  DROP TABLE "payload"."research_overview_publication_years" CASCADE;
  DROP TABLE "payload"."research_overview_office_address" CASCADE;
  DROP TABLE "payload"."research_overview" CASCADE;
  DROP TABLE "payload"."research_facilities_labs" CASCADE;
  DROP TABLE "payload"."research_facilities" CASCADE;
  DROP TABLE "payload"."research_ipfc_b1_items" CASCADE;
  DROP TABLE "payload"."research_ipfc_b4_items" CASCADE;
  DROP TABLE "payload"."research_ipfc_b6_items" CASCADE;
  DROP TABLE "payload"."research_ipfc" CASCADE;
  DROP TABLE "payload"."research_consultancy_b2_items" CASCADE;
  DROP TABLE "payload"."research_consultancy_b4_items" CASCADE;
  DROP TABLE "payload"."research_consultancy_b6_columns" CASCADE;
  DROP TABLE "payload"."research_consultancy_b6_rows" CASCADE;
  DROP TABLE "payload"."research_consultancy" CASCADE;
  DROP TABLE "payload"."research_policies_b2_items" CASCADE;
  DROP TABLE "payload"."research_policies_b4_items" CASCADE;
  DROP TABLE "payload"."research_policies_b7_columns" CASCADE;
  DROP TABLE "payload"."research_policies_b7_rows" CASCADE;
  DROP TABLE "payload"."research_policies_b8_columns" CASCADE;
  DROP TABLE "payload"."research_policies_b8_rows" CASCADE;
  DROP TABLE "payload"."research_policies_b9_columns" CASCADE;
  DROP TABLE "payload"."research_policies_b9_rows" CASCADE;
  DROP TABLE "payload"."research_policies_b11_items" CASCADE;
  DROP TABLE "payload"."research_policies" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b7_columns" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b7_rows" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b8_columns" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b8_rows" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b9_columns" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b9_rows" CASCADE;
  DROP TABLE "payload"."_research_policies_v_version_b11_items" CASCADE;
  DROP TABLE "payload"."_research_policies_v" CASCADE;
  DROP TABLE "payload"."_examinations_menu_v_version_items" CASCADE;
  DROP TABLE "payload"."_examinations_menu_v" CASCADE;
  DROP TABLE "payload"."_campus_transport_v_version_incharges" CASCADE;
  DROP TABLE "payload"."_campus_transport_v_version_routes" CASCADE;
  DROP TABLE "payload"."_campus_transport_v" CASCADE;
  DROP TABLE "payload"."clubs_activities_activities" CASCADE;
  DROP TABLE "payload"."clubs_activities" CASCADE;
  DROP TABLE "payload"."_clubs_memories_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_memories_v" CASCADE;
  DROP TABLE "payload"."_clubs_came_v_version_facts" CASCADE;
  DROP TABLE "payload"."_clubs_came_v_version_domains" CASCADE;
  DROP TABLE "payload"."_clubs_came_v_version_collection" CASCADE;
  DROP TABLE "payload"."_clubs_came_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_came_v" CASCADE;
  DROP TABLE "payload"."departments_reels_reels" CASCADE;
  DROP TABLE "payload"."departments_reels" CASCADE;
  DROP TABLE "payload"."_departments_labs_v_version_labs" CASCADE;
  DROP TABLE "payload"."_departments_labs_v" CASCADE;
  DROP TABLE "payload"."departments_placements_placement_stats" CASCADE;
  DROP TABLE "payload"."departments_placements_internship_stats" CASCADE;
  DROP TABLE "payload"."departments_placements_internships" CASCADE;
  DROP TABLE "payload"."departments_placements_internship_points" CASCADE;
  DROP TABLE "payload"."departments_placements" CASCADE;
  DROP TABLE "payload"."departments_mous_mous" CASCADE;
  DROP TABLE "payload"."departments_mous" CASCADE;
  DROP TABLE "payload"."_departments_subjects_v_version_subjects" CASCADE;
  DROP TABLE "payload"."_departments_subjects_v" CASCADE;
  DROP TABLE "payload"."_syllabus_documents_v_version_regulations" CASCADE;
  DROP TABLE "payload"."_syllabus_documents_v_version_complete_pdfs" CASCADE;
  DROP TABLE "payload"."_syllabus_documents_v_version_fallback_pdfs" CASCADE;
  DROP TABLE "payload"."_syllabus_documents_v" CASCADE;
  DROP TABLE "payload"."syllabus_cse_courses" CASCADE;
  DROP TABLE "payload"."syllabus_cse_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_cse" CASCADE;
  DROP TABLE "payload"."_syllabus_aiml_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_aiml_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_aiml_v" CASCADE;
  DROP TABLE "payload"."syllabus_mechanical_courses" CASCADE;
  DROP TABLE "payload"."syllabus_mechanical_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_mechanical" CASCADE;
  DROP TABLE "payload"."about_composition_people" CASCADE;
  DROP TABLE "payload"."about_composition" CASCADE;
  DROP TABLE "payload"."_about_quick_nav_v_version_tabs" CASCADE;
  DROP TABLE "payload"."_about_quick_nav_v_version_jump_links" CASCADE;
  DROP TABLE "payload"."_about_quick_nav_v" CASCADE;
  DROP TABLE "payload"."about_messages_principal" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b6_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b8_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v_version_b9_items" CASCADE;
  DROP TABLE "payload"."_admissions_eligibility_v" CASCADE;
  DROP TABLE "payload"."_admissions_fee_structure_v_version_b2_columns" CASCADE;
  DROP TABLE "payload"."_admissions_fee_structure_v_version_b2_rows" CASCADE;
  DROP TABLE "payload"."_admissions_fee_structure_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_admissions_fee_structure_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_admissions_fee_structure_v" CASCADE;
  DROP TABLE "payload"."_campus_cafeteria_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_campus_cafeteria_v" CASCADE;
  DROP TYPE "payload"."enum_iqac_nav_status";
  DROP TYPE "payload"."enum_iqac_distinctiveness_status";
  DROP TYPE "payload"."enum__iqac_distinctiveness_v_version_status";
  DROP TYPE "payload"."enum__iqac_policies_v_version_status";
  DROP TYPE "payload"."enum_student_life_nss_reports_status";
  DROP TYPE "payload"."enum_placements_overview_hero_status";
  DROP TYPE "payload"."enum__research_quick_nav_v_version_status";
  DROP TYPE "payload"."enum_research_overview_status";
  DROP TYPE "payload"."enum_research_facilities_status";
  DROP TYPE "payload"."enum_research_ipfc_status";
  DROP TYPE "payload"."enum_research_consultancy_status";
  DROP TYPE "payload"."enum_research_policies_status";
  DROP TYPE "payload"."enum__research_policies_v_version_status";
  DROP TYPE "payload"."enum__examinations_menu_v_version_status";
  DROP TYPE "payload"."enum__campus_transport_v_version_status";
  DROP TYPE "payload"."enum_clubs_activities_status";
  DROP TYPE "payload"."enum__clubs_memories_v_version_status";
  DROP TYPE "payload"."enum__clubs_came_v_version_status";
  DROP TYPE "payload"."enum_departments_reels_status";
  DROP TYPE "payload"."enum__departments_labs_v_version_status";
  DROP TYPE "payload"."enum_departments_placements_status";
  DROP TYPE "payload"."enum_departments_mous_status";
  DROP TYPE "payload"."enum__departments_subjects_v_version_status";
  DROP TYPE "payload"."enum__syllabus_documents_v_version_status";
  DROP TYPE "payload"."enum_syllabus_cse_status";
  DROP TYPE "payload"."enum__syllabus_aiml_v_version_status";
  DROP TYPE "payload"."enum_syllabus_mechanical_status";
  DROP TYPE "payload"."enum_about_composition_status";
  DROP TYPE "payload"."enum__about_quick_nav_v_version_status";
  DROP TYPE "payload"."enum_about_messages_principal_status";
  DROP TYPE "payload"."enum__admissions_eligibility_v_version_status";
  DROP TYPE "payload"."enum__admissions_fee_structure_v_version_status";
  DROP TYPE "payload"."enum__campus_cafeteria_v_version_status";`)
}
