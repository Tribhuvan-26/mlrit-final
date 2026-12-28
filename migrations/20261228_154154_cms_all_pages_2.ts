import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Tables for every page section. Only adds. Split in parts, each in its own
 * transaction: all of it at once needs more locks than the live database has.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "payload"."enum_iqac_minutes_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__about_financials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__admissions_quick_nav_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_placements_shared_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_about_rdc_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_areas_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_centers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_sponsored_projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_publications_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__research_patents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_research_entrepreneurship_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_index_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_detail_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_clubs_apex_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_code_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__clubs_cie_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__student_life_facilities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__student_life_discover_mlr_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_objectives_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_intake_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_departments_committees_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__departments_labels_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_cse_ds_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__syllabus_ece_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_syllabus_aeronautical_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_admissions_mlrit_story_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_menu_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__site_side_buttons_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_about_messages_dean_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_admissions_how_to_apply_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_admissions_eligibility_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__campus_hostels_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."_home_testimonials_v_version_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"linkedin" varchar,
  	"twitter" varchar,
  	"youtube" varchar,
  	"github" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_recruiters_v_version_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_overview_v_version_mission_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_iqac_feedback_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_certificates_certificate_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"timeline" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_coe_function_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_contact_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"name" varchar,
  	"purpose" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"is_toll_free" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."about_overview_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_about_vision_mission_v_version_mission_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_academics_overview_v_version_programme_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"body" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_fees_other_fees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"amount" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_fees_v_version_payment_modes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"mode" varchar,
  	"detail" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_placements_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_innovation_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_why_mlrit_clubs_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"description" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_placements_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"role" varchar,
  	"package_amount" varchar,
  	"offers" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_innovation_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_why_mlrit_v_version_clubs_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_brief_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."chronicles_overview_archive_stories" (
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
  CREATE TABLE "payload"."_chronicles_overview_v_version_most_read_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section" varchar,
  	"title" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_chronicles_overview_v_version_newsletters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_downloads_calendar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"is_current" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_fee_results_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_pyqs_v_version_btech_papers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_examinations_regulations_v_version_document_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regulation" varchar,
  	"badge" varchar,
  	"label" varchar,
  	"description" varchar,
  	"pdf" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."examinations_timetable_internal_timetables" (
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
  CREATE TABLE "payload"."_iqac_naac_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_global_certification_v_version_cert_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"issuer" varchar,
  	"description" varchar,
  	"skills" varchar,
  	"students_count" varchar,
  	"logo_src" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_industry_readiness_v_version_branches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"branch" varchar,
  	"curriculum" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."research_support_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"purpose" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_student_life_overview_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_overview_values_second_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo" varchar,
  	"word" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_overview_v_version_values_second_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo" varchar,
  	"word" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_counselling_b_category_eligibility" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_counselling_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_support_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"search_words" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_support_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"designation" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."admissions_by_degree_programmes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"degree" varchar,
  	"abbreviation" varchar,
  	"name" varchar,
  	"seats" numeric,
  	"duration" varchar,
  	"description" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."examinations_syllabus_regulations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_examinations_syllabus_v_version_semesters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_placements_alumni_v_version_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."site_faculty_profile_department_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"name" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_policies_reservation_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar,
  	"convener" varchar,
  	"management" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."_admissions_policies_v_version_reservation_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" varchar,
  	"convener" varchar,
  	"management" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."iqac_minutes_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."iqac_minutes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_eyebrow" varchar DEFAULT 'IQAC',
  	"header_title" varchar DEFAULT 'IQAC MoM',
  	"header_italic" varchar DEFAULT '',
  	"header_dek" varchar DEFAULT 'Minutes of Internal Quality Assurance Cell meetings, published academic year-wise.',
  	"heading" varchar DEFAULT 'Minutes of Meeting',
  	"intro" varchar DEFAULT 'Download the minutes of each IQAC meeting by academic year.',
  	"open_label" varchar DEFAULT 'Open →',
  	"_status" "payload"."enum_iqac_minutes_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_about_financials_v_version_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_about_financials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_eyebrow" varchar DEFAULT 'Governance',
  	"version_header_title" varchar DEFAULT 'Financial Statements',
  	"version_header_italic" varchar DEFAULT '',
  	"version_header_dek" varchar DEFAULT 'Audited financial statements of the institution, published year-wise.',
  	"version_heading" varchar DEFAULT 'Statements',
  	"version_intro" varchar DEFAULT 'Year-wise financial statements hosted on the institutional file server.',
  	"version_open_label" varchar DEFAULT 'Open →',
  	"version__status" "payload"."enum__about_financials_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_admissions_quick_nav_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_quick_nav_v_version_section_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"page" varchar,
  	"anchor" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_admissions_quick_nav_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__admissions_quick_nav_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."placements_shared_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."placements_shared" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_name" varchar DEFAULT 'Ravi Chandra.P',
  	"contact_designation" varchar DEFAULT 'Head-Placements & Industry Relations',
  	"mobile_label" varchar DEFAULT 'Mobile:',
  	"mobile" varchar DEFAULT '98499 91299',
  	"dial_number" varchar DEFAULT '+919849991299',
  	"email_label" varchar DEFAULT 'Email:',
  	"email" varchar DEFAULT 'ravichandra@mlrinstitutions.ac.in',
  	"_status" "payload"."enum_placements_shared_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."research_about_rdc_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_about_rdc_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_about_rdc" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT '01 · About the R&D Cell',
  	"title_lead" varchar DEFAULT 'An independent cell, nurturing research',
  	"title_accent" varchar DEFAULT 'across the institute.',
  	"quote" varchar DEFAULT 'We focus on need-based technology — research that solves a real problem, for industry, society, or students.',
  	"quote_by" varchar DEFAULT 'MLRIT R&D Cell',
  	"_status" "payload"."enum_research_about_rdc_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_areas_v_version_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"areas" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_areas_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT '02 · Research Areas & Thrust Areas',
  	"version_title_lead" varchar DEFAULT 'Where MLRIT research',
  	"version_title_accent" varchar DEFAULT 'is focused.',
  	"version_intro" varchar DEFAULT 'Research at MLRIT spans six departments — each with defined thrust areas aligned to industry need, national priority programmes, and doctoral supervisor expertise.',
  	"version__status" "payload"."enum__research_areas_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_centers_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_centers_v_version_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_centers_v_version_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_centers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_eyebrow" varchar DEFAULT 'Centre 01 / CSE',
  	"version_b1_title" varchar DEFAULT 'Computer Science and Engineering',
  	"version_b1_italic" varchar DEFAULT 'Research Centre',
  	"version_b2_text" varchar DEFAULT 'The CSE centre supports doctoral research and sponsored projects in machine learning, data engineering, software engineering, cyber security and cloud computing. Scholars work alongside faculty in the AI/ML lab and the centre’s high-performance compute facility. The centre is JNTUH-recognised, with full-time and part-time research scholars under recognised supervisors.',
  	"version_b4_eyebrow" varchar DEFAULT 'Centre 02 / ECE',
  	"version_b4_title" varchar DEFAULT 'Electronics and Communication',
  	"version_b4_italic" varchar DEFAULT 'Research Centre',
  	"version_b5_text" varchar DEFAULT 'The ECE centre advances research in VLSI design, embedded and IoT systems, wireless communications and signal processing. Industry-grade EDA tooling — Cadence, Synopsys, Xilinx — supports both teaching and doctoral work. Research scholars contribute to sponsored projects from DST, DRDO, and industry sponsors in the semiconductor and telecom space.',
  	"version_b7_eyebrow" varchar DEFAULT 'Centre 03 / Mechanical',
  	"version_b7_title" varchar DEFAULT 'Mechanical Engineering',
  	"version_b7_italic" varchar DEFAULT 'Research Centre',
  	"version_b8_text" varchar DEFAULT 'Mechanical Engineering research at MLRIT spans composite materials, thermal and fluid engineering, manufacturing processes, robotics and renewable energy. Hands-on laboratories — including CNC, 3D-printing and materials testing — support both experimental and computational work. The centre collaborates with aerospace and manufacturing partners on applied projects.',
  	"version__status" "payload"."enum__research_centers_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_research_sponsored_projects_v_version_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_sponsored_projects_v_version_b4_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_sponsored_projects_v_version_b4_rows" (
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
  CREATE TABLE "payload"."_research_sponsored_projects_v_version_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_sponsored_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b2_eyebrow" varchar DEFAULT 'Ongoing Projects',
  	"version_b2_title" varchar DEFAULT 'Selected projects',
  	"version_b2_italic" varchar DEFAULT 'currently underway.',
  	"version_b3_text" varchar DEFAULT 'A snapshot of funded projects from the three departmental research centres.',
  	"version_b5_eyebrow" varchar DEFAULT 'Funding Partners',
  	"version_b5_title" varchar DEFAULT 'Where our research',
  	"version_b5_italic" varchar DEFAULT 'grants come from.',
  	"version_b6_text" varchar DEFAULT 'MLRIT faculty have secured grants from a broad mix of central agencies and industry.',
  	"version_b8_eyebrow" varchar DEFAULT 'Proposal Support',
  	"version_b8_title" varchar DEFAULT 'Faculty: working on',
  	"version_b8_italic" varchar DEFAULT 'a grant proposal?',
  	"version_b9_text" varchar DEFAULT 'The R&D Cell helps with budgeting, agency selection, formatting and reviewer-style internal review before submission.',
  	"version_b10_label" varchar DEFAULT 'Talk to the R&D Cell',
  	"version_b10_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"version__status" "payload"."enum__research_sponsored_projects_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_publications_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_publications_b5_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_publications_b5_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_publications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_src" varchar DEFAULT '/images/research/publications-research.jpeg',
  	"b1_alt" varchar DEFAULT 'MLRIT research profile infographic showing Scopus publications and citations, h-index progression, Web of Science publications, patents, and funded projects, snapshot as on 16 September 2026.',
  	"b2_eyebrow" varchar DEFAULT '2025',
  	"b2_title" varchar DEFAULT '120+ papers',
  	"b2_italic" varchar DEFAULT 'across five departments.',
  	"b4_eyebrow" varchar DEFAULT 'Year-wise',
  	"b4_title" varchar DEFAULT 'Publication counts',
  	"b4_italic" varchar DEFAULT 'since 2016.',
  	"b6_eyebrow" varchar DEFAULT 'Faculty Note',
  	"b6_title" varchar DEFAULT 'Add your',
  	"b6_italic" varchar DEFAULT 'publication.',
  	"b7_text" varchar DEFAULT 'Faculty should send citations and publication PDFs to research@mlrit.ac.in. Submissions may qualify for the Research Incentive Scheme.',
  	"b8_label" varchar DEFAULT 'Submit a Publication',
  	"b8_href" varchar DEFAULT 'mailto:research@mlrit.ac.in',
  	"_status" "payload"."enum_research_publications_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_research_patents_v_version_b1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_patents_v_version_b3_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_patents_v_version_b3_rows" (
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
  CREATE TABLE "payload"."_research_patents_v_version_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_patents_v_version_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_research_patents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b2_eyebrow" varchar DEFAULT 'Granted',
  	"version_b2_title" varchar DEFAULT 'Recently granted',
  	"version_b2_italic" varchar DEFAULT 'patents.',
  	"version_b4_eyebrow" varchar DEFAULT 'Published',
  	"version_b4_title" varchar DEFAULT 'Recently published',
  	"version_b4_italic" varchar DEFAULT 'patents.',
  	"version_b6_eyebrow" varchar DEFAULT 'How to file',
  	"version_b6_title" varchar DEFAULT 'The filing process',
  	"version_b6_italic" varchar DEFAULT 'at MLRIT.',
  	"version_b7_text" varchar DEFAULT 'Faculty and students approach the IPFC with an invention disclosure. From there, the centre runs the full process.',
  	"version__status" "payload"."enum__research_patents_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."research_entrepreneurship_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."research_entrepreneurship" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'Approach',
  	"b1_title" varchar DEFAULT 'From idea',
  	"b1_italic" varchar DEFAULT 'to enterprise.',
  	"b2_text" varchar DEFAULT 'MLRIT operates an Innovation and Entrepreneurship programme designed to guide startup concepts from initial conception through formal incorporation. The Innovation Cell, IPFC, and R&D Cell collaborate to deliver mentorship, intellectual-property safeguards, laboratory access, and investor connections.',
  	"b3_text" varchar DEFAULT 'Every venture that walks out of MLRIT carries IP we helped protect, a mentor we helped find, and a pitch we helped sharpen.',
  	"b3_attribution" varchar DEFAULT 'MLRIT Innovation Cell',
  	"b4_eyebrow" varchar DEFAULT 'Support',
  	"b4_title" varchar DEFAULT 'What students and faculty',
  	"b4_italic" varchar DEFAULT 'can access.',
  	"b6_eyebrow" varchar DEFAULT 'Backed by policy',
  	"b6_title" varchar DEFAULT 'Innovation and',
  	"b6_italic" varchar DEFAULT 'Entrepreneurship Policy.',
  	"b7_text" varchar DEFAULT 'The institute’s policy establishes operational guidelines for student and faculty ventures — addressing IP ownership, equity participation in spin-offs, faculty entrepreneur-leave provisions, and facility-usage rules. The complete policy document is available in the Policies and Forms library.',
  	"b8_label" varchar DEFAULT 'Open the Policy Library',
  	"b8_href" varchar DEFAULT '/research/policies',
  	"_status" "payload"."enum_research_entrepreneurship_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_index_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_index_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar DEFAULT 'Chapter 04 · Campus',
  	"version_hero_heading" varchar DEFAULT 'The clubs of',
  	"version_hero_heading_muted" varchar DEFAULT 'MLRIT.',
  	"version_hero_text" varchar DEFAULT 'Fourteen student-led communities on the Dundigal campus. Technical, cultural, sport, department, service — every branch and every corner has a room to walk into.',
  	"version_wall_count" varchar DEFAULT 'The wall · {shown} of {total}',
  	"version_wall_heading" varchar DEFAULT 'Pick a room to walk into.',
  	"version_all_label" varchar DEFAULT 'All',
  	"version_explore_club_label" varchar DEFAULT 'Explore club',
  	"version_closing_eyebrow" varchar DEFAULT 'Your turn',
  	"version_closing_heading" varchar DEFAULT 'Find your people.',
  	"version_closing_text" varchar DEFAULT 'Walk into any meeting. Bring your curiosity. First year or final year, any branch — the door is open.',
  	"version_closing_button" varchar DEFAULT 'Explore student life',
  	"version_closing_link" varchar DEFAULT '/student-life',
  	"version__status" "payload"."enum__clubs_index_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_events_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"club" varchar,
  	"title" varchar,
  	"tag" varchar,
  	"blurb" varchar,
  	"poster" varchar,
  	"link" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_clubs_events_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_detail_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_all_clubs_label" varchar DEFAULT 'All Clubs & Societies',
  	"version_title_word" varchar DEFAULT 'Club',
  	"version_members_word" varchar DEFAULT 'members',
  	"version_about_eyebrow" varchar DEFAULT 'About the club',
  	"version_plain_about_heading" varchar DEFAULT 'About the club',
  	"version_what_heading" varchar DEFAULT 'What is {club}?',
  	"version_why_heading" varchar DEFAULT 'Why {club}?',
  	"version_activities_heading" varchar DEFAULT 'What do they do?',
  	"version_recognition_heading" varchar DEFAULT 'Achievements & recognition',
  	"version_events_eyebrow" varchar DEFAULT 'Event posters',
  	"version_events_heading" varchar DEFAULT 'On the',
  	"version_events_heading_accent" varchar DEFAULT 'floor',
  	"version_events_note" varchar DEFAULT 'Hover a poster for details, or click through to the real recap.',
  	"version_events_note_no_posters" varchar DEFAULT 'Placeholder artwork for now — hover a poster for details, or click through to the real recap.',
  	"version_events_note_no_links" varchar DEFAULT 'Sample posters for now — real event artwork drops in here soon. Hover a poster for details.',
  	"version_view_post_label" varchar DEFAULT 'View post',
  	"version_sample_poster_label" varchar DEFAULT 'Sample poster',
  	"version_view_instagram_label" varchar DEFAULT 'View on Instagram',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from',
  	"version_closing_heading" varchar DEFAULT 'Want in?',
  	"version_closing_heading_accent" varchar DEFAULT 'Reach out to {club}.',
  	"version_closing_text" varchar DEFAULT 'Drop by a session, follow the club on campus, or ask your student coordinator how to join.',
  	"version_join_label" varchar DEFAULT 'Join {club}',
  	"version_explore_label" varchar DEFAULT 'Explore student life',
  	"version_explore_link" varchar DEFAULT '/student-life',
  	"version__status" "payload"."enum__clubs_detail_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."clubs_apex_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_apex_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_apex_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"video" varchar,
  	"poster" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_apex_memories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"label" varchar,
  	"caption" varchar,
  	"category" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."clubs_apex" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_video" varchar DEFAULT '/videos/apex-hero.mp4',
  	"back_label" varchar DEFAULT '← Clubs & Societies',
  	"hero_tag" varchar DEFAULT 'MLRIT · APEX · Esports & Game Development',
  	"scroll_label" varchar DEFAULT 'Scroll',
  	"quote" varchar DEFAULT 'Not here to take part. Here to take over.',
  	"quote_eyebrow" varchar DEFAULT 'APEX · MLRIT',
  	"about_heading" varchar DEFAULT 'What is APEX?',
  	"about_text" varchar DEFAULT 'APEX MLRIT is a student-led esports and game development community. Established March 2024, it brings players, developers, designers and storytellers into one active gaming culture on the Dundigal campus. The club runs Valorant, BGMI, FIFA and multi-title events — bootcamps, casting, production and content collabs. Members ship real mobile, PC and VR games on Unity, Unreal Engine and Godot. Others film, cast or run the media desk for the tournament next week. We build teams, scrim regularly and climb leaderboards. Inclusive, respectful and hype — we celebrate wins, share highlights and make friends for life.',
  	"how_eyebrow" varchar DEFAULT 'How it works',
  	"how_heading" varchar DEFAULT 'Five domains. One community.',
  	"book_mark" varchar DEFAULT 'APEX · MLRIT',
  	"cover_title" varchar DEFAULT 'What
  We Do?',
  	"cover_text" varchar DEFAULT 'Five domains of game and interactive media — from development to storytelling.',
  	"open_hint" varchar DEFAULT 'Click to open',
  	"prev_hint" varchar DEFAULT '← prev',
  	"next_hint" varchar DEFAULT 'next →',
  	"close_hint" varchar DEFAULT 'close →',
  	"collection_number" varchar DEFAULT '02',
  	"collection_heading" varchar DEFAULT 'Collection',
  	"memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"memory_heading" varchar DEFAULT 'Moments from APEX',
  	"memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"_status" "payload"."enum_clubs_apex_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_clubs_code_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_code_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"sub" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_code_v_version_collection" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"quote" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_code_v_version_memories" (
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
  CREATE TABLE "payload"."_clubs_code_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_video" varchar DEFAULT '/videos/code-hero.mp4',
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · CODE · Department Programming Club',
  	"version_scroll_label" varchar DEFAULT 'Scroll',
  	"version_quote" varchar DEFAULT 'From your first Hello, World to your final system design interview.',
  	"version_quote_eyebrow" varchar DEFAULT 'CODE · MLRIT',
  	"version_about_heading" varchar DEFAULT 'What is CODE Club?',
  	"version_about_text" varchar DEFAULT 'CODE Club is the department-level programming home for every year — from a first "Hello, World" to final-year system design interviews. Syntax and system design live years apart in the syllabus, so CODE Club exists to keep them connected — through weekly problem sets, peer debugging, and placement-focused prep.',
  	"version_how_eyebrow" varchar DEFAULT 'How it works',
  	"version_how_heading" varchar DEFAULT 'Four habits. Every year.',
  	"version_book_mark" varchar DEFAULT 'CODE · MLRIT',
  	"version_cover_title" varchar DEFAULT 'What
  We Do?',
  	"version_cover_text" varchar DEFAULT 'Four habits, every year — problem sets, debugging, placement prep, and guided projects.',
  	"version_open_hint" varchar DEFAULT 'Click to open',
  	"version_prev_hint" varchar DEFAULT '← prev',
  	"version_next_hint" varchar DEFAULT 'next →',
  	"version_close_hint" varchar DEFAULT 'close →',
  	"version_collection_number" varchar DEFAULT '02',
  	"version_collection_heading" varchar DEFAULT 'Collection',
  	"version_memory_eyebrow" varchar DEFAULT 'Memory Lane',
  	"version_memory_heading" varchar DEFAULT 'Moments from CODE',
  	"version_memory_intro" varchar DEFAULT 'Every moment, a story.',
  	"version__status" "payload"."enum__clubs_code_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_about_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_vision_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_rooms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"logo" varchar,
  	"name" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kind" varchar,
  	"date" varchar,
  	"body" varchar,
  	"poster" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image" varchar,
  	"caption" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"link" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_clubs_cie_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_back_label" varchar DEFAULT '← Clubs & Societies',
  	"version_hero_tag" varchar DEFAULT 'MLRIT · Centre for Innovation & Entrepreneurship',
  	"version_hero_image" varchar DEFAULT '/images/clubs/cie-hero.svg',
  	"version_hero_image_alt" varchar DEFAULT 'CIE — Centre for Innovation and Entrepreneurship',
  	"version_hero_eyebrow" varchar DEFAULT 'Ideate · Build · Innovate',
  	"version_hero_heading" varchar DEFAULT 'Where ideas become real ventures.',
  	"version_hero_text" varchar DEFAULT 'A student-driven community of builders, designers, writers and first-time founders — turning curiosity into shipped work through projects, workshops, hackathons and mentorship.',
  	"version_site_button" varchar DEFAULT 'Visit mlritcie.in',
  	"version_site_link" varchar DEFAULT 'https://mlritcie.in',
  	"version_read_on_button" varchar DEFAULT 'Read on',
  	"version_about_chapter" varchar DEFAULT '§ Chapter Two',
  	"version_about_number" varchar DEFAULT '02',
  	"version_about_eyebrow" varchar DEFAULT 'About · The room',
  	"version_about_heading" varchar DEFAULT 'A student-run incubator, built for building.',
  	"version_band_image" varchar DEFAULT '/images/clubs/cie/gallery/cie.jpg',
  	"version_band_label" varchar DEFAULT '§ Field notes · The floor',
  	"version_band_quote" varchar DEFAULT 'Every idea starts somewhere.',
  	"version_vision_eyebrow" varchar DEFAULT 'Vision & Mission',
  	"version_pillars_eyebrow" varchar DEFAULT 'Six pillars · How we work',
  	"version_pillars_heading" varchar DEFAULT 'Six ways of moving.',
  	"version_pillars_range" varchar DEFAULT '§ 01 → 06',
  	"version_pillar_word" varchar DEFAULT 'Pillar',
  	"version_rooms_backdrop" varchar DEFAULT '/images/clubs/cie/decor/beam.svg',
  	"version_rooms_eyebrow" varchar DEFAULT 'What''s inside',
  	"version_rooms_heading" varchar DEFAULT 'Four rooms. Four teams.',
  	"version_rooms_note" varchar DEFAULT '§ 04 / MP · CS · PD · SC',
  	"version_room_word" varchar DEFAULT 'Vertical',
  	"version_events_eyebrow" varchar DEFAULT 'Events',
  	"version_events_heading" varchar DEFAULT 'The record.',
  	"version_events_hint" varchar DEFAULT 'Hover any poster to read what it was.',
  	"version_facilities_eyebrow" varchar DEFAULT 'Facilities',
  	"version_facilities_heading" varchar DEFAULT 'Rooms we use.',
  	"version_numbers_chapter" varchar DEFAULT '§ Chapter Seven',
  	"version_numbers_eyebrow" varchar DEFAULT 'By the numbers',
  	"version_numbers_heading" varchar DEFAULT 'In practice.',
  	"version_values_eyebrow" varchar DEFAULT 'Core values',
  	"version_gallery_eyebrow" varchar DEFAULT 'Gallery',
  	"version_gallery_heading" varchar DEFAULT 'Living document.',
  	"version_gallery_button" varchar DEFAULT 'Full archive on mlritcie.in',
  	"version_gallery_link" varchar DEFAULT 'https://mlritcie.in/gallery',
  	"version_contact_eyebrow" varchar DEFAULT 'Get involved',
  	"version_contact_heading" varchar DEFAULT 'Bring the idea.',
  	"version_contact_text" varchar DEFAULT 'Any branch, any year. Walk in during club hours, or reach out on any channel below.',
  	"version_email_button" varchar DEFAULT 'Email us',
  	"version_address_label" varchar DEFAULT 'Address',
  	"version_address" varchar DEFAULT 'MLRIT, Dundigal,
  Hyderabad, Telangana 500043',
  	"version_emails_label" varchar DEFAULT 'Email',
  	"version_follow_label" varchar DEFAULT 'Follow',
  	"version__status" "payload"."enum__clubs_cie_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_student_life_facilities_v_version_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag" varchar,
  	"description" varchar,
  	"cover" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_facilities_v_version_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"facility" varchar,
  	"image" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_facilities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'On-Campus Facilities',
  	"version_explore_label" varchar DEFAULT 'EXPLORE',
  	"version_gallery_hint" varchar DEFAULT 'drag or use ← → keys',
  	"version__status" "payload"."enum__student_life_facilities_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_student_life_discover_mlr_v_version_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab" varchar,
  	"title" varchar,
  	"embed_url" varchar,
  	"iframe_title" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_student_life_discover_mlr_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'Virtual Campus Tour',
  	"version_heading" varchar DEFAULT 'Explore MLRIT,',
  	"version_heading_italic" varchar DEFAULT 'from wherever you are.',
  	"version_intro" varchar DEFAULT 'Step inside every corner of our campus through official 360° panoramas — classrooms, labs, sports facilities, and more.',
  	"version_loading_text" varchar DEFAULT 'Loading tour…',
  	"version_error_title" varchar DEFAULT 'Tour unavailable',
  	"version_error_text" varchar DEFAULT 'This 360° view could not be loaded. Please try visiting',
  	"version_error_link_label" varchar DEFAULT 'the official tour page',
  	"version_error_link" varchar DEFAULT '/old/virtual-tour',
  	"version_error_text_end" varchar DEFAULT 'directly.',
  	"version__status" "payload"."enum__student_life_discover_mlr_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_objectives_peos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"code" varchar,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_objectives" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_objectives_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_intake_v_version_intake" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"year" varchar,
  	"students" numeric,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_intake_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__departments_intake_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."departments_committees_committees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dept" varchar,
  	"tag" varchar,
  	"name" varchar,
  	"members" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."departments_committees" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_departments_committees_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_departments_labels_v_version_obe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_departments_labels_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_back_label" varchar DEFAULT '← Academics',
  	"version_back_link" varchar DEFAULT '/academics/undergraduate',
  	"version_hero_eyebrow" varchar DEFAULT 'Department ·',
  	"version_degree_label" varchar DEFAULT 'Degree',
  	"version_duration_label" varchar DEFAULT 'Duration',
  	"version_level_label" varchar DEFAULT 'Level',
  	"version_admissions_button" varchar DEFAULT 'Admissions',
  	"version_admissions_link" varchar DEFAULT '/admissions/overview',
  	"version_programme_button" varchar DEFAULT 'Read the programme',
  	"version_programme_link" varchar DEFAULT '#overview',
  	"version_reel_caption" varchar DEFAULT 'In their words',
  	"version_reel_button" varchar DEFAULT 'Watch reel',
  	"version_reel_close" varchar DEFAULT 'Close',
  	"version_reel_title" varchar DEFAULT 'Watch on Instagram',
  	"version_reel_hint" varchar DEFAULT 'Tap to open reel ↗',
  	"version_tab_overview" varchar DEFAULT 'Overview',
  	"version_tab_objectives" varchar DEFAULT 'Objectives and Outcomes',
  	"version_tab_faculty" varchar DEFAULT 'Faculty Profiles',
  	"version_tab_curriculum" varchar DEFAULT 'Curriculum',
  	"version_tab_achievements" varchar DEFAULT 'Achievements',
  	"version_tab_publications" varchar DEFAULT 'Publications and Research',
  	"version_tab_placements" varchar DEFAULT 'Internships and Placements',
  	"version_tab_mous" varchar DEFAULT 'MOUs',
  	"version_tab_committees" varchar DEFAULT 'Committees',
  	"version_nav_heading" varchar DEFAULT 'Quick Nav',
  	"version_nav_introduction" varchar DEFAULT 'Introduction',
  	"version_nav_vision" varchar DEFAULT 'Vision & Mission',
  	"version_nav_teaching" varchar DEFAULT 'Teaching',
  	"version_nav_history" varchar DEFAULT 'History',
  	"version_nav_labs" varchar DEFAULT 'Labs',
  	"version_nav_peos" varchar DEFAULT 'PEOs',
  	"version_nav_obe" varchar DEFAULT 'OBE',
  	"version_nav_handbook" varchar DEFAULT 'Handbook',
  	"version_nav_faculty" varchar DEFAULT 'All Faculty',
  	"version_nav_syllabus_pdfs" varchar DEFAULT 'Syllabus PDFs',
  	"version_nav_catalog" varchar DEFAULT 'Course Catalog',
  	"version_nav_explorer" varchar DEFAULT 'Syllabus Explorer',
  	"version_nav_first_year_pdf" varchar DEFAULT 'Syllabus PDF',
  	"version_nav_first_year" varchar DEFAULT 'Year 1 Syllabus',
  	"version_nav_mba_syllabus" varchar DEFAULT 'Syllabus',
  	"version_nav_achievements" varchar DEFAULT 'Achievements',
  	"version_nav_honour" varchar DEFAULT 'Roll of Honour',
  	"version_nav_publications" varchar DEFAULT 'Publications',
  	"version_nav_placements" varchar DEFAULT 'Placement Highlights',
  	"version_nav_internships" varchar DEFAULT 'Internships',
  	"version_nav_mous" varchar DEFAULT 'MOUs',
  	"version_nav_dac" varchar DEFAULT 'DAC',
  	"version_nav_pac" varchar DEFAULT 'PAC',
  	"version_nav_experts" varchar DEFAULT 'Domain Experts',
  	"version_intro_heading" varchar DEFAULT 'Introduction',
  	"version_hod_caption" varchar DEFAULT 'From the HOD''s Desk',
  	"version_vision_mission_heading" varchar DEFAULT 'Vision and Mission',
  	"version_vision_title" varchar DEFAULT 'Vision',
  	"version_mission_title" varchar DEFAULT 'Mission',
  	"version_teaching_heading" varchar DEFAULT 'Innovative Teaching Methodology',
  	"version_history_heading" varchar DEFAULT 'History of the Department',
  	"version_intake_title" varchar DEFAULT 'Year-Wise Student Intake',
  	"version_intake_tagline" varchar DEFAULT 'Growing Stronger Every Year',
  	"version_intake_unit" varchar DEFAULT 'STUDENTS',
  	"version_labs_heading" varchar DEFAULT 'Academic Laboratories ({count} Labs)',
  	"version_peos_heading" varchar DEFAULT 'Programme Educational Objectives',
  	"version_obe_heading" varchar DEFAULT 'Outcome Based Education (OBE)',
  	"version_obe_ug_title" varchar DEFAULT 'B.Tech',
  	"version_obe_pg_title" varchar DEFAULT 'M.Tech',
  	"version_handbook_heading" varchar DEFAULT 'Handbook',
  	"version_handbook_title" varchar DEFAULT 'Programme Handbook',
  	"version_handbook_body" varchar DEFAULT 'Comprehensive document covering curriculum, regulations, attendance, evaluation, code of conduct and all programme-level information.',
  	"version_handbook_contact" varchar DEFAULT 'Available from the department office. Contact your HOD or email',
  	"version_handbook_email" varchar DEFAULT 'info@mlrinstitutions.ac.in',
  	"version_faculty_heading" varchar DEFAULT 'Faculty Profiles',
  	"version_faculty_intro" varchar DEFAULT 'The department is led by a doctoral-strong team across teaching, research and industry engagement. Total faculty:',
  	"version_all_subjects" varchar DEFAULT 'All Subjects',
  	"version_view_profile" varchar DEFAULT 'View profile',
  	"version_achievements_heading" varchar DEFAULT 'Achievements',
  	"version_student_achievements" varchar DEFAULT 'Student Achievements',
  	"version_faculty_achievements" varchar DEFAULT 'Faculty Achievements',
  	"version_achievements_empty" varchar DEFAULT 'Faculty achievements for this department will be updated soon.',
  	"version_honour_heading" varchar DEFAULT 'Roll of Honour',
  	"version_honour_year" varchar DEFAULT 'Year',
  	"version_honour_name" varchar DEFAULT 'Name',
  	"version_honour_achievement" varchar DEFAULT 'Achievement',
  	"version_honour_score" varchar DEFAULT 'Score',
  	"version_honour_empty" varchar DEFAULT 'Student achievers, gold-medalists and university rank-holders are honoured each year.',
  	"version_publications_heading" varchar DEFAULT 'Publications and Research',
  	"version_publications_all" varchar DEFAULT 'All',
  	"version_publications_empty" varchar DEFAULT 'Faculty publications for this department are being compiled.',
  	"version_placements_heading" varchar DEFAULT 'Internships and Placements',
  	"version_placement_highlights" varchar DEFAULT 'Placement Highlights',
  	"version_internships_heading" varchar DEFAULT 'Internships',
  	"version_internship_count" varchar DEFAULT '{count} Students — {year}',
  	"version_placements_more" varchar DEFAULT 'See the full institute-wide placement performance on the',
  	"version_placements_more_link" varchar DEFAULT 'Placements page',
  	"version_placements_more_url" varchar DEFAULT '/placements',
  	"version_mous_heading" varchar DEFAULT 'MOUs',
  	"version_mous_intro" varchar DEFAULT 'Memorandums of Understanding with industry, research and academic organisations specific to this department.',
  	"version_mous_empty" varchar DEFAULT 'MoU details for this department will be added soon.',
  	"version_committees_heading" varchar DEFAULT 'Departmental Committees',
  	"version_committee_note" varchar DEFAULT 'Senior internal & external advisors shaping departmental direction.',
  	"version__status" "payload"."enum__departments_labels_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_cse_ds_courses" (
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
  CREATE TABLE "payload"."syllabus_cse_ds_older_courses" (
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
  CREATE TABLE "payload"."syllabus_cse_ds" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_cse_ds_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_syllabus_ece_v_version_courses" (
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
  CREATE TABLE "payload"."_syllabus_ece_v_version_older_courses" (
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
  CREATE TABLE "payload"."_syllabus_ece_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "payload"."enum__syllabus_ece_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."syllabus_aeronautical_courses" (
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
  CREATE TABLE "payload"."syllabus_aeronautical_older_courses" (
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
  CREATE TABLE "payload"."syllabus_aeronautical" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_syllabus_aeronautical_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."admissions_mlrit_story_letters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"letter" varchar,
  	"label" varchar,
  	"desc" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_mlrit_story" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "payload"."enum_admissions_mlrit_story_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_site_menu_v_version_menus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"blurb" varchar,
  	"image" varchar,
  	"caption" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_menu_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"menu" varchar,
  	"column" varchar,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_menu_v_version_clubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"name" varchar,
  	"logo" varchar,
  	"initials" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_menu_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_logo" varchar DEFAULT '/legacy/mlrit-logo-main.png',
  	"version_institute_name" varchar DEFAULT 'MLR Institute of Technology',
  	"version_contact_label" varchar DEFAULT 'Contact',
  	"version_contact_href" varchar DEFAULT '/admissions/support',
  	"version_contact_label_mobile" varchar DEFAULT 'Contact the Institute',
  	"version_chronicles_label" varchar DEFAULT 'MLRIT Chronicles',
  	"version_chronicles_href" varchar DEFAULT '/chronicles',
  	"version_chronicles_badge" varchar DEFAULT 'New',
  	"version_explore_label" varchar DEFAULT 'Explore',
  	"version_photo_tag" varchar DEFAULT 'MLRIT',
  	"version_mobile_title" varchar DEFAULT 'Menu',
  	"version_club_label" varchar DEFAULT 'Club',
  	"version_quick_nav_title" varchar DEFAULT 'Quick Nav',
  	"version__status" "payload"."enum__site_menu_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."_site_side_buttons_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_side_buttons_v_version_sub_popup_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"note" varchar,
  	"href" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_site_side_buttons_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_brochure_label" varchar DEFAULT 'Brochure',
  	"version_brochure_file_name" varchar DEFAULT 'MLRIT-Brochure-2026.pdf',
  	"version_resources_label" varchar DEFAULT 'Resources',
  	"version_popup_title" varchar DEFAULT 'Student Corner',
  	"version_popup_note" varchar DEFAULT 'Quick access to portals',
  	"version_sub_popup_title" varchar DEFAULT 'Syllabus & PYQs',
  	"version__status" "payload"."enum__site_side_buttons_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  CREATE TABLE "payload"."about_messages_dean" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'Academic excellence at MLRIT is not a slogan — it is a practice. Outcome-Based Education, regular curriculum review with industry experts, and a culture of measurable assessment combine to produce graduates ready for the world they will shape.',
  	"b1_attribution" varchar DEFAULT 'Dr. V. Radhika Devi',
  	"b1_role" varchar DEFAULT 'Director, MLR Institute of Technology',
  	"b2_text" varchar DEFAULT 'The Dean''s office anchors curriculum design, examination governance, and Programme Outcome (PO) attainment across every department. Through autonomous status, MLRIT now refreshes regulations on a rolling cycle — keeping the curriculum aligned with what industry needs next.',
  	"b3_label" varchar DEFAULT 'Open the academics overview →',
  	"b3_href" varchar DEFAULT '/academics',
  	"_status" "payload"."enum_about_messages_dean_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."admissions_how_to_apply_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_how_to_apply_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_how_to_apply_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_how_to_apply_b5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_how_to_apply" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_text" varchar DEFAULT 'Admissions to MLRIT are managed through TS-EAMCET (B.Tech), GATE / TS-PGECET (M.Tech) and TS-ICET (MBA). 30% of B.Tech seats are filled under Management Quota.',
  	"b3_title" varchar DEFAULT 'Documents required at reporting',
  	"_status" "payload"."enum_admissions_how_to_apply_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."admissions_eligibility_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility_b6_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility_b9_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar
  );
  CREATE TABLE "payload"."admissions_eligibility" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"b1_eyebrow" varchar DEFAULT 'Undergraduate',
  	"b1_title" varchar DEFAULT 'B.Tech',
  	"b1_italic" varchar DEFAULT 'Eligibility',
  	"b2_title" varchar DEFAULT 'Convener Quota (70% of seats)',
  	"b3_title" varchar DEFAULT 'Management Quota (30% of seats)',
  	"b4_title" varchar DEFAULT 'Lateral Entry to B.Tech (2nd Year)',
  	"b5_eyebrow" varchar DEFAULT 'Postgraduate',
  	"b5_title" varchar DEFAULT 'M.Tech',
  	"b5_italic" varchar DEFAULT 'Eligibility',
  	"b6_title" varchar DEFAULT 'Admission criteria',
  	"b7_eyebrow" varchar DEFAULT 'Postgraduate',
  	"b7_title" varchar DEFAULT 'MBA',
  	"b7_italic" varchar DEFAULT 'Eligibility',
  	"b8_title" varchar DEFAULT 'Admission criteria',
  	"_status" "payload"."enum_admissions_eligibility_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"num" varchar,
  	"label" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b5_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b5_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"c1" varchar,
  	"c2" varchar,
  	"c3" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b7_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"detail" varchar,
  	"tag" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v_version_b8_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"item_id" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "payload"."_campus_hostels_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_b1_text" varchar DEFAULT 'Over 1,650 students call MLRIT home — a green, clean campus with fresh air, professional resident staff, and everything needed to study, rest, and grow.',
  	"version_b5_caption" varchar DEFAULT 'Study hours are mandatory in designated study rooms.',
  	"version_b6_eyebrow" varchar DEFAULT 'Contacts',
  	"version_b6_title" varchar DEFAULT 'Hostel Management',
  	"version_b6_italic" varchar DEFAULT 'team.',
  	"version__status" "payload"."enum__campus_hostels_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  ALTER TABLE "payload"."_home_testimonials_v_version_social_links" ADD CONSTRAINT "_home_testimonials_v_version_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_testimonials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_recruiters_v_version_names" ADD CONSTRAINT "_placements_recruiters_v_version_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_recruiters_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_overview_v_version_mission_points" ADD CONSTRAINT "_iqac_overview_v_version_mission_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_feedback_v_version_links" ADD CONSTRAINT "_iqac_feedback_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_feedback_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_certificates_certificate_list" ADD CONSTRAINT "examinations_certificates_certificate_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_coe_function_list" ADD CONSTRAINT "examinations_coe_function_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_coe"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_contact_contacts" ADD CONSTRAINT "examinations_contact_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_overview_pillars" ADD CONSTRAINT "about_overview_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_vision_mission_v_version_mission_points" ADD CONSTRAINT "_about_vision_mission_v_version_mission_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_vision_mission_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_academics_overview_v_version_programme_cards" ADD CONSTRAINT "_academics_overview_v_version_programme_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_academics_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_fees_other_fees" ADD CONSTRAINT "admissions_fees_other_fees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_fees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_fees_v_version_payment_modes" ADD CONSTRAINT "_admissions_fees_v_version_payment_modes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_fees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_placements_logos" ADD CONSTRAINT "admissions_why_mlrit_placements_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_innovation_links" ADD CONSTRAINT "admissions_why_mlrit_innovation_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_why_mlrit_clubs_photos" ADD CONSTRAINT "admissions_why_mlrit_clubs_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_why_mlrit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_placements_rows" ADD CONSTRAINT "_admissions_why_mlrit_v_version_placements_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_innovation_gallery" ADD CONSTRAINT "_admissions_why_mlrit_v_version_innovation_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_why_mlrit_v_version_clubs_list" ADD CONSTRAINT "_admissions_why_mlrit_v_version_clubs_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_why_mlrit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_brief_items" ADD CONSTRAINT "chronicles_overview_brief_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."chronicles_overview_archive_stories" ADD CONSTRAINT "chronicles_overview_archive_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."chronicles_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_most_read_stories" ADD CONSTRAINT "_chronicles_overview_v_version_most_read_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_chronicles_overview_v_version_newsletters" ADD CONSTRAINT "_chronicles_overview_v_version_newsletters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_chronicles_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_downloads_calendar_list" ADD CONSTRAINT "examinations_downloads_calendar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_fee_results_v_version_steps" ADD CONSTRAINT "_examinations_fee_results_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_fee_results_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_pyqs_v_version_btech_papers" ADD CONSTRAINT "_examinations_pyqs_v_version_btech_papers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_pyqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_regulations_v_version_document_list" ADD CONSTRAINT "_examinations_regulations_v_version_document_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_regulations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_timetable_internal_timetables" ADD CONSTRAINT "examinations_timetable_internal_timetables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_timetable_internal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_iqac_naac_v_version_documents" ADD CONSTRAINT "_iqac_naac_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_iqac_naac_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_global_certification_v_version_cert_cards" ADD CONSTRAINT "_placements_global_certification_v_version_cert_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_global_certification_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_industry_readiness_v_version_branches" ADD CONSTRAINT "_placements_industry_readiness_v_version_branches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_industry_readiness_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_support_contacts" ADD CONSTRAINT "research_support_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_overview_v_version_stats" ADD CONSTRAINT "_student_life_overview_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_overview_values_second_row" ADD CONSTRAINT "admissions_overview_values_second_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_overview"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_overview_v_version_values_second_row" ADD CONSTRAINT "_admissions_overview_v_version_values_second_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_overview_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_counselling_b_category_eligibility" ADD CONSTRAINT "admissions_counselling_b_category_eligibility_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_counselling"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_counselling_v_version_documents" ADD CONSTRAINT "_admissions_counselling_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_counselling_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_support_faqs" ADD CONSTRAINT "admissions_support_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_support_v_version_contacts" ADD CONSTRAINT "_admissions_support_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_by_degree_programmes" ADD CONSTRAINT "admissions_by_degree_programmes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_by_degree"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."examinations_syllabus_regulations" ADD CONSTRAINT "examinations_syllabus_regulations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."examinations_syllabus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_examinations_syllabus_v_version_semesters" ADD CONSTRAINT "_examinations_syllabus_v_version_semesters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_examinations_syllabus_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_placements_alumni_v_version_cards" ADD CONSTRAINT "_placements_alumni_v_version_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_placements_alumni_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_faculty_profile_department_names" ADD CONSTRAINT "site_faculty_profile_department_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_faculty_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_policies_reservation_rows" ADD CONSTRAINT "admissions_policies_reservation_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_policies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_policies_v_version_reservation_rows" ADD CONSTRAINT "_admissions_policies_v_version_reservation_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_policies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."iqac_minutes_documents" ADD CONSTRAINT "iqac_minutes_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."iqac_minutes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_about_financials_v_version_documents" ADD CONSTRAINT "_about_financials_v_version_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_about_financials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_quick_nav_v_version_links" ADD CONSTRAINT "_admissions_quick_nav_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_admissions_quick_nav_v_version_section_links" ADD CONSTRAINT "_admissions_quick_nav_v_version_section_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_admissions_quick_nav_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."placements_shared_menu" ADD CONSTRAINT "placements_shared_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."placements_shared"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_about_rdc_paragraphs" ADD CONSTRAINT "research_about_rdc_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_about_rdc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_about_rdc_stats" ADD CONSTRAINT "research_about_rdc_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_about_rdc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_areas_v_version_departments" ADD CONSTRAINT "_research_areas_v_version_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_areas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_centers_v_version_b3_items" ADD CONSTRAINT "_research_centers_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_centers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_centers_v_version_b6_items" ADD CONSTRAINT "_research_centers_v_version_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_centers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_centers_v_version_b9_items" ADD CONSTRAINT "_research_centers_v_version_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_centers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_sponsored_projects_v_version_b1_items" ADD CONSTRAINT "_research_sponsored_projects_v_version_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_sponsored_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_sponsored_projects_v_version_b4_columns" ADD CONSTRAINT "_research_sponsored_projects_v_version_b4_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_sponsored_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_sponsored_projects_v_version_b4_rows" ADD CONSTRAINT "_research_sponsored_projects_v_version_b4_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_sponsored_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_sponsored_projects_v_version_b7_items" ADD CONSTRAINT "_research_sponsored_projects_v_version_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_sponsored_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_publications_b3_items" ADD CONSTRAINT "research_publications_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_publications_b5_columns" ADD CONSTRAINT "research_publications_b5_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_publications_b5_rows" ADD CONSTRAINT "research_publications_b5_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_patents_v_version_b1_items" ADD CONSTRAINT "_research_patents_v_version_b1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_patents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_patents_v_version_b3_columns" ADD CONSTRAINT "_research_patents_v_version_b3_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_patents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_patents_v_version_b3_rows" ADD CONSTRAINT "_research_patents_v_version_b3_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_patents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_patents_v_version_b5_items" ADD CONSTRAINT "_research_patents_v_version_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_patents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_research_patents_v_version_b8_items" ADD CONSTRAINT "_research_patents_v_version_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_research_patents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."research_entrepreneurship_b5_items" ADD CONSTRAINT "research_entrepreneurship_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."research_entrepreneurship"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_index_v_version_stats" ADD CONSTRAINT "_clubs_index_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_index_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_events_events" ADD CONSTRAINT "clubs_events_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_apex_facts" ADD CONSTRAINT "clubs_apex_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_apex"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_apex_domains" ADD CONSTRAINT "clubs_apex_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_apex"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_apex_collection" ADD CONSTRAINT "clubs_apex_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_apex"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."clubs_apex_memories" ADD CONSTRAINT "clubs_apex_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."clubs_apex"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_code_v_version_facts" ADD CONSTRAINT "_clubs_code_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_code_v_version_domains" ADD CONSTRAINT "_clubs_code_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_code_v_version_collection" ADD CONSTRAINT "_clubs_code_v_version_collection_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_code_v_version_memories" ADD CONSTRAINT "_clubs_code_v_version_memories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_about_facts" ADD CONSTRAINT "_clubs_cie_v_version_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_about_paragraphs" ADD CONSTRAINT "_clubs_cie_v_version_about_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_vision_blocks" ADD CONSTRAINT "_clubs_cie_v_version_vision_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_pillars" ADD CONSTRAINT "_clubs_cie_v_version_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_rooms" ADD CONSTRAINT "_clubs_cie_v_version_rooms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_events" ADD CONSTRAINT "_clubs_cie_v_version_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_facilities" ADD CONSTRAINT "_clubs_cie_v_version_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_stats" ADD CONSTRAINT "_clubs_cie_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_values" ADD CONSTRAINT "_clubs_cie_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_gallery" ADD CONSTRAINT "_clubs_cie_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_emails" ADD CONSTRAINT "_clubs_cie_v_version_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_clubs_cie_v_version_socials" ADD CONSTRAINT "_clubs_cie_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_clubs_cie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_facilities_v_version_facilities" ADD CONSTRAINT "_student_life_facilities_v_version_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_facilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_facilities_v_version_photos" ADD CONSTRAINT "_student_life_facilities_v_version_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_facilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_student_life_discover_mlr_v_version_locations" ADD CONSTRAINT "_student_life_discover_mlr_v_version_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_student_life_discover_mlr_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_objectives_peos" ADD CONSTRAINT "departments_objectives_peos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_objectives"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_intake_v_version_intake" ADD CONSTRAINT "_departments_intake_v_version_intake_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_intake_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."departments_committees_committees" ADD CONSTRAINT "departments_committees_committees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."departments_committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_departments_labels_v_version_obe_items" ADD CONSTRAINT "_departments_labels_v_version_obe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_departments_labels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_cse_ds_courses" ADD CONSTRAINT "syllabus_cse_ds_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_cse_ds"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_cse_ds_older_courses" ADD CONSTRAINT "syllabus_cse_ds_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_cse_ds"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_ece_v_version_courses" ADD CONSTRAINT "_syllabus_ece_v_version_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_ece_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_syllabus_ece_v_version_older_courses" ADD CONSTRAINT "_syllabus_ece_v_version_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_syllabus_ece_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_aeronautical_courses" ADD CONSTRAINT "syllabus_aeronautical_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_aeronautical"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."syllabus_aeronautical_older_courses" ADD CONSTRAINT "syllabus_aeronautical_older_courses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."syllabus_aeronautical"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_mlrit_story_letters" ADD CONSTRAINT "admissions_mlrit_story_letters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_mlrit_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_menu_v_version_menus" ADD CONSTRAINT "_site_menu_v_version_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_menu_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_menu_v_version_links" ADD CONSTRAINT "_site_menu_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_menu_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_menu_v_version_clubs" ADD CONSTRAINT "_site_menu_v_version_clubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_menu_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_side_buttons_v_version_links" ADD CONSTRAINT "_site_side_buttons_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_side_buttons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_site_side_buttons_v_version_sub_popup_links" ADD CONSTRAINT "_site_side_buttons_v_version_sub_popup_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_site_side_buttons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_how_to_apply_b2_items" ADD CONSTRAINT "admissions_how_to_apply_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_how_to_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_how_to_apply_b3_items" ADD CONSTRAINT "admissions_how_to_apply_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_how_to_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_how_to_apply_b4_items" ADD CONSTRAINT "admissions_how_to_apply_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_how_to_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_how_to_apply_b5_items" ADD CONSTRAINT "admissions_how_to_apply_b5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_how_to_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b2_items" ADD CONSTRAINT "admissions_eligibility_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b3_items" ADD CONSTRAINT "admissions_eligibility_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b4_items" ADD CONSTRAINT "admissions_eligibility_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b6_items" ADD CONSTRAINT "admissions_eligibility_b6_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b8_items" ADD CONSTRAINT "admissions_eligibility_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admissions_eligibility_b9_items" ADD CONSTRAINT "admissions_eligibility_b9_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admissions_eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b2_items" ADD CONSTRAINT "_campus_hostels_v_version_b2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b3_items" ADD CONSTRAINT "_campus_hostels_v_version_b3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b4_items" ADD CONSTRAINT "_campus_hostels_v_version_b4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b5_columns" ADD CONSTRAINT "_campus_hostels_v_version_b5_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b5_rows" ADD CONSTRAINT "_campus_hostels_v_version_b5_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b7_items" ADD CONSTRAINT "_campus_hostels_v_version_b7_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_campus_hostels_v_version_b8_items" ADD CONSTRAINT "_campus_hostels_v_version_b8_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_campus_hostels_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_home_testimonials_v_version_social_links_order_idx" ON "payload"."_home_testimonials_v_version_social_links" USING btree ("_order");
  CREATE INDEX "_home_testimonials_v_version_social_links_parent_id_idx" ON "payload"."_home_testimonials_v_version_social_links" USING btree ("_parent_id");
  CREATE INDEX "_placements_recruiters_v_version_names_order_idx" ON "payload"."_placements_recruiters_v_version_names" USING btree ("_order");
  CREATE INDEX "_placements_recruiters_v_version_names_parent_id_idx" ON "payload"."_placements_recruiters_v_version_names" USING btree ("_parent_id");
  CREATE INDEX "_iqac_overview_v_version_mission_points_order_idx" ON "payload"."_iqac_overview_v_version_mission_points" USING btree ("_order");
  CREATE INDEX "_iqac_overview_v_version_mission_points_parent_id_idx" ON "payload"."_iqac_overview_v_version_mission_points" USING btree ("_parent_id");
  CREATE INDEX "_iqac_feedback_v_version_links_order_idx" ON "payload"."_iqac_feedback_v_version_links" USING btree ("_order");
  CREATE INDEX "_iqac_feedback_v_version_links_parent_id_idx" ON "payload"."_iqac_feedback_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "examinations_certificates_certificate_list_order_idx" ON "payload"."examinations_certificates_certificate_list" USING btree ("_order");
  CREATE INDEX "examinations_certificates_certificate_list_parent_id_idx" ON "payload"."examinations_certificates_certificate_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_coe_function_list_order_idx" ON "payload"."examinations_coe_function_list" USING btree ("_order");
  CREATE INDEX "examinations_coe_function_list_parent_id_idx" ON "payload"."examinations_coe_function_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_contact_contacts_order_idx" ON "payload"."examinations_contact_contacts" USING btree ("_order");
  CREATE INDEX "examinations_contact_contacts_parent_id_idx" ON "payload"."examinations_contact_contacts" USING btree ("_parent_id");
  CREATE INDEX "about_overview_pillars_order_idx" ON "payload"."about_overview_pillars" USING btree ("_order");
  CREATE INDEX "about_overview_pillars_parent_id_idx" ON "payload"."about_overview_pillars" USING btree ("_parent_id");
  CREATE INDEX "_about_vision_mission_v_version_mission_points_order_idx" ON "payload"."_about_vision_mission_v_version_mission_points" USING btree ("_order");
  CREATE INDEX "_about_vision_mission_v_version_mission_points_parent_id_idx" ON "payload"."_about_vision_mission_v_version_mission_points" USING btree ("_parent_id");
  CREATE INDEX "_academics_overview_v_version_programme_cards_order_idx" ON "payload"."_academics_overview_v_version_programme_cards" USING btree ("_order");
  CREATE INDEX "_academics_overview_v_version_programme_cards_parent_id_idx" ON "payload"."_academics_overview_v_version_programme_cards" USING btree ("_parent_id");
  CREATE INDEX "admissions_fees_other_fees_order_idx" ON "payload"."admissions_fees_other_fees" USING btree ("_order");
  CREATE INDEX "admissions_fees_other_fees_parent_id_idx" ON "payload"."admissions_fees_other_fees" USING btree ("_parent_id");
  CREATE INDEX "_admissions_fees_v_version_payment_modes_order_idx" ON "payload"."_admissions_fees_v_version_payment_modes" USING btree ("_order");
  CREATE INDEX "_admissions_fees_v_version_payment_modes_parent_id_idx" ON "payload"."_admissions_fees_v_version_payment_modes" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_placements_logos_order_idx" ON "payload"."admissions_why_mlrit_placements_logos" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_placements_logos_parent_id_idx" ON "payload"."admissions_why_mlrit_placements_logos" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_innovation_links_order_idx" ON "payload"."admissions_why_mlrit_innovation_links" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_innovation_links_parent_id_idx" ON "payload"."admissions_why_mlrit_innovation_links" USING btree ("_parent_id");
  CREATE INDEX "admissions_why_mlrit_clubs_photos_order_idx" ON "payload"."admissions_why_mlrit_clubs_photos" USING btree ("_order");
  CREATE INDEX "admissions_why_mlrit_clubs_photos_parent_id_idx" ON "payload"."admissions_why_mlrit_clubs_photos" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_rows_order_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_rows" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_placements_rows_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_placements_rows" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_gallery_order_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_gallery" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_innovation_gallery_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_innovation_gallery" USING btree ("_parent_id");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_list_order_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_list" USING btree ("_order");
  CREATE INDEX "_admissions_why_mlrit_v_version_clubs_list_parent_id_idx" ON "payload"."_admissions_why_mlrit_v_version_clubs_list" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_brief_items_order_idx" ON "payload"."chronicles_overview_brief_items" USING btree ("_order");
  CREATE INDEX "chronicles_overview_brief_items_parent_id_idx" ON "payload"."chronicles_overview_brief_items" USING btree ("_parent_id");
  CREATE INDEX "chronicles_overview_archive_stories_order_idx" ON "payload"."chronicles_overview_archive_stories" USING btree ("_order");
  CREATE INDEX "chronicles_overview_archive_stories_parent_id_idx" ON "payload"."chronicles_overview_archive_stories" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_most_read_stories_order_idx" ON "payload"."_chronicles_overview_v_version_most_read_stories" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_most_read_stories_parent_id_idx" ON "payload"."_chronicles_overview_v_version_most_read_stories" USING btree ("_parent_id");
  CREATE INDEX "_chronicles_overview_v_version_newsletters_order_idx" ON "payload"."_chronicles_overview_v_version_newsletters" USING btree ("_order");
  CREATE INDEX "_chronicles_overview_v_version_newsletters_parent_id_idx" ON "payload"."_chronicles_overview_v_version_newsletters" USING btree ("_parent_id");
  CREATE INDEX "examinations_downloads_calendar_list_order_idx" ON "payload"."examinations_downloads_calendar_list" USING btree ("_order");
  CREATE INDEX "examinations_downloads_calendar_list_parent_id_idx" ON "payload"."examinations_downloads_calendar_list" USING btree ("_parent_id");
  CREATE INDEX "_examinations_fee_results_v_version_steps_order_idx" ON "payload"."_examinations_fee_results_v_version_steps" USING btree ("_order");
  CREATE INDEX "_examinations_fee_results_v_version_steps_parent_id_idx" ON "payload"."_examinations_fee_results_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_examinations_pyqs_v_version_btech_papers_order_idx" ON "payload"."_examinations_pyqs_v_version_btech_papers" USING btree ("_order");
  CREATE INDEX "_examinations_pyqs_v_version_btech_papers_parent_id_idx" ON "payload"."_examinations_pyqs_v_version_btech_papers" USING btree ("_parent_id");
  CREATE INDEX "_examinations_regulations_v_version_document_list_order_idx" ON "payload"."_examinations_regulations_v_version_document_list" USING btree ("_order");
  CREATE INDEX "_examinations_regulations_v_version_document_list_parent_id_idx" ON "payload"."_examinations_regulations_v_version_document_list" USING btree ("_parent_id");
  CREATE INDEX "examinations_timetable_internal_timetables_order_idx" ON "payload"."examinations_timetable_internal_timetables" USING btree ("_order");
  CREATE INDEX "examinations_timetable_internal_timetables_parent_id_idx" ON "payload"."examinations_timetable_internal_timetables" USING btree ("_parent_id");
  CREATE INDEX "_iqac_naac_v_version_documents_order_idx" ON "payload"."_iqac_naac_v_version_documents" USING btree ("_order");
  CREATE INDEX "_iqac_naac_v_version_documents_parent_id_idx" ON "payload"."_iqac_naac_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_placements_global_certification_v_version_cert_cards_order_idx" ON "payload"."_placements_global_certification_v_version_cert_cards" USING btree ("_order");
  CREATE INDEX "_placements_global_certification_v_version_cert_cards_parent_id_idx" ON "payload"."_placements_global_certification_v_version_cert_cards" USING btree ("_parent_id");
  CREATE INDEX "_placements_industry_readiness_v_version_branches_order_idx" ON "payload"."_placements_industry_readiness_v_version_branches" USING btree ("_order");
  CREATE INDEX "_placements_industry_readiness_v_version_branches_parent_id_idx" ON "payload"."_placements_industry_readiness_v_version_branches" USING btree ("_parent_id");
  CREATE INDEX "research_support_contacts_order_idx" ON "payload"."research_support_contacts" USING btree ("_order");
  CREATE INDEX "research_support_contacts_parent_id_idx" ON "payload"."research_support_contacts" USING btree ("_parent_id");
  CREATE INDEX "_student_life_overview_v_version_stats_order_idx" ON "payload"."_student_life_overview_v_version_stats" USING btree ("_order");
  CREATE INDEX "_student_life_overview_v_version_stats_parent_id_idx" ON "payload"."_student_life_overview_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "admissions_overview_values_second_row_order_idx" ON "payload"."admissions_overview_values_second_row" USING btree ("_order");
  CREATE INDEX "admissions_overview_values_second_row_parent_id_idx" ON "payload"."admissions_overview_values_second_row" USING btree ("_parent_id");
  CREATE INDEX "_admissions_overview_v_version_values_second_row_order_idx" ON "payload"."_admissions_overview_v_version_values_second_row" USING btree ("_order");
  CREATE INDEX "_admissions_overview_v_version_values_second_row_parent_id_idx" ON "payload"."_admissions_overview_v_version_values_second_row" USING btree ("_parent_id");
  CREATE INDEX "admissions_counselling_b_category_eligibility_order_idx" ON "payload"."admissions_counselling_b_category_eligibility" USING btree ("_order");
  CREATE INDEX "admissions_counselling_b_category_eligibility_parent_id_idx" ON "payload"."admissions_counselling_b_category_eligibility" USING btree ("_parent_id");
  CREATE INDEX "_admissions_counselling_v_version_documents_order_idx" ON "payload"."_admissions_counselling_v_version_documents" USING btree ("_order");
  CREATE INDEX "_admissions_counselling_v_version_documents_parent_id_idx" ON "payload"."_admissions_counselling_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "admissions_support_faqs_order_idx" ON "payload"."admissions_support_faqs" USING btree ("_order");
  CREATE INDEX "admissions_support_faqs_parent_id_idx" ON "payload"."admissions_support_faqs" USING btree ("_parent_id");
  CREATE INDEX "_admissions_support_v_version_contacts_order_idx" ON "payload"."_admissions_support_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_admissions_support_v_version_contacts_parent_id_idx" ON "payload"."_admissions_support_v_version_contacts" USING btree ("_parent_id");
  CREATE INDEX "admissions_by_degree_programmes_order_idx" ON "payload"."admissions_by_degree_programmes" USING btree ("_order");
  CREATE INDEX "admissions_by_degree_programmes_parent_id_idx" ON "payload"."admissions_by_degree_programmes" USING btree ("_parent_id");
  CREATE INDEX "examinations_syllabus_regulations_order_idx" ON "payload"."examinations_syllabus_regulations" USING btree ("_order");
  CREATE INDEX "examinations_syllabus_regulations_parent_id_idx" ON "payload"."examinations_syllabus_regulations" USING btree ("_parent_id");
  CREATE INDEX "_examinations_syllabus_v_version_semesters_order_idx" ON "payload"."_examinations_syllabus_v_version_semesters" USING btree ("_order");
  CREATE INDEX "_examinations_syllabus_v_version_semesters_parent_id_idx" ON "payload"."_examinations_syllabus_v_version_semesters" USING btree ("_parent_id");
  CREATE INDEX "_placements_alumni_v_version_cards_order_idx" ON "payload"."_placements_alumni_v_version_cards" USING btree ("_order");
  CREATE INDEX "_placements_alumni_v_version_cards_parent_id_idx" ON "payload"."_placements_alumni_v_version_cards" USING btree ("_parent_id");
  CREATE INDEX "site_faculty_profile_department_names_order_idx" ON "payload"."site_faculty_profile_department_names" USING btree ("_order");
  CREATE INDEX "site_faculty_profile_department_names_parent_id_idx" ON "payload"."site_faculty_profile_department_names" USING btree ("_parent_id");
  CREATE INDEX "admissions_policies_reservation_rows_order_idx" ON "payload"."admissions_policies_reservation_rows" USING btree ("_order");
  CREATE INDEX "admissions_policies_reservation_rows_parent_id_idx" ON "payload"."admissions_policies_reservation_rows" USING btree ("_parent_id");
  CREATE INDEX "_admissions_policies_v_version_reservation_rows_order_idx" ON "payload"."_admissions_policies_v_version_reservation_rows" USING btree ("_order");
  CREATE INDEX "_admissions_policies_v_version_reservation_rows_parent_id_idx" ON "payload"."_admissions_policies_v_version_reservation_rows" USING btree ("_parent_id");
  CREATE INDEX "iqac_minutes_documents_order_idx" ON "payload"."iqac_minutes_documents" USING btree ("_order");
  CREATE INDEX "iqac_minutes_documents_parent_id_idx" ON "payload"."iqac_minutes_documents" USING btree ("_parent_id");
  CREATE INDEX "iqac_minutes__status_idx" ON "payload"."iqac_minutes" USING btree ("_status");
  CREATE INDEX "_about_financials_v_version_documents_order_idx" ON "payload"."_about_financials_v_version_documents" USING btree ("_order");
  CREATE INDEX "_about_financials_v_version_documents_parent_id_idx" ON "payload"."_about_financials_v_version_documents" USING btree ("_parent_id");
  CREATE INDEX "_about_financials_v_version_version__status_idx" ON "payload"."_about_financials_v" USING btree ("version__status");
  CREATE INDEX "_about_financials_v_created_at_idx" ON "payload"."_about_financials_v" USING btree ("created_at");
  CREATE INDEX "_about_financials_v_updated_at_idx" ON "payload"."_about_financials_v" USING btree ("updated_at");
  CREATE INDEX "_about_financials_v_latest_idx" ON "payload"."_about_financials_v" USING btree ("latest");
  CREATE INDEX "_admissions_quick_nav_v_version_links_order_idx" ON "payload"."_admissions_quick_nav_v_version_links" USING btree ("_order");
  CREATE INDEX "_admissions_quick_nav_v_version_links_parent_id_idx" ON "payload"."_admissions_quick_nav_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_admissions_quick_nav_v_version_section_links_order_idx" ON "payload"."_admissions_quick_nav_v_version_section_links" USING btree ("_order");
  CREATE INDEX "_admissions_quick_nav_v_version_section_links_parent_id_idx" ON "payload"."_admissions_quick_nav_v_version_section_links" USING btree ("_parent_id");
  CREATE INDEX "_admissions_quick_nav_v_version_version__status_idx" ON "payload"."_admissions_quick_nav_v" USING btree ("version__status");
  CREATE INDEX "_admissions_quick_nav_v_created_at_idx" ON "payload"."_admissions_quick_nav_v" USING btree ("created_at");
  CREATE INDEX "_admissions_quick_nav_v_updated_at_idx" ON "payload"."_admissions_quick_nav_v" USING btree ("updated_at");
  CREATE INDEX "_admissions_quick_nav_v_latest_idx" ON "payload"."_admissions_quick_nav_v" USING btree ("latest");
  CREATE INDEX "placements_shared_menu_order_idx" ON "payload"."placements_shared_menu" USING btree ("_order");
  CREATE INDEX "placements_shared_menu_parent_id_idx" ON "payload"."placements_shared_menu" USING btree ("_parent_id");
  CREATE INDEX "placements_shared__status_idx" ON "payload"."placements_shared" USING btree ("_status");
  CREATE INDEX "research_about_rdc_paragraphs_order_idx" ON "payload"."research_about_rdc_paragraphs" USING btree ("_order");
  CREATE INDEX "research_about_rdc_paragraphs_parent_id_idx" ON "payload"."research_about_rdc_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "research_about_rdc_stats_order_idx" ON "payload"."research_about_rdc_stats" USING btree ("_order");
  CREATE INDEX "research_about_rdc_stats_parent_id_idx" ON "payload"."research_about_rdc_stats" USING btree ("_parent_id");
  CREATE INDEX "research_about_rdc__status_idx" ON "payload"."research_about_rdc" USING btree ("_status");
  CREATE INDEX "_research_areas_v_version_departments_order_idx" ON "payload"."_research_areas_v_version_departments" USING btree ("_order");
  CREATE INDEX "_research_areas_v_version_departments_parent_id_idx" ON "payload"."_research_areas_v_version_departments" USING btree ("_parent_id");
  CREATE INDEX "_research_areas_v_version_version__status_idx" ON "payload"."_research_areas_v" USING btree ("version__status");
  CREATE INDEX "_research_areas_v_created_at_idx" ON "payload"."_research_areas_v" USING btree ("created_at");
  CREATE INDEX "_research_areas_v_updated_at_idx" ON "payload"."_research_areas_v" USING btree ("updated_at");
  CREATE INDEX "_research_areas_v_latest_idx" ON "payload"."_research_areas_v" USING btree ("latest");
  CREATE INDEX "_research_centers_v_version_b3_items_order_idx" ON "payload"."_research_centers_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_research_centers_v_version_b3_items_parent_id_idx" ON "payload"."_research_centers_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_research_centers_v_version_b6_items_order_idx" ON "payload"."_research_centers_v_version_b6_items" USING btree ("_order");
  CREATE INDEX "_research_centers_v_version_b6_items_parent_id_idx" ON "payload"."_research_centers_v_version_b6_items" USING btree ("_parent_id");
  CREATE INDEX "_research_centers_v_version_b9_items_order_idx" ON "payload"."_research_centers_v_version_b9_items" USING btree ("_order");
  CREATE INDEX "_research_centers_v_version_b9_items_parent_id_idx" ON "payload"."_research_centers_v_version_b9_items" USING btree ("_parent_id");
  CREATE INDEX "_research_centers_v_version_version__status_idx" ON "payload"."_research_centers_v" USING btree ("version__status");
  CREATE INDEX "_research_centers_v_created_at_idx" ON "payload"."_research_centers_v" USING btree ("created_at");
  CREATE INDEX "_research_centers_v_updated_at_idx" ON "payload"."_research_centers_v" USING btree ("updated_at");
  CREATE INDEX "_research_centers_v_latest_idx" ON "payload"."_research_centers_v" USING btree ("latest");
  CREATE INDEX "_research_sponsored_projects_v_version_b1_items_order_idx" ON "payload"."_research_sponsored_projects_v_version_b1_items" USING btree ("_order");
  CREATE INDEX "_research_sponsored_projects_v_version_b1_items_parent_id_idx" ON "payload"."_research_sponsored_projects_v_version_b1_items" USING btree ("_parent_id");
  CREATE INDEX "_research_sponsored_projects_v_version_b4_columns_order_idx" ON "payload"."_research_sponsored_projects_v_version_b4_columns" USING btree ("_order");
  CREATE INDEX "_research_sponsored_projects_v_version_b4_columns_parent_id_idx" ON "payload"."_research_sponsored_projects_v_version_b4_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_sponsored_projects_v_version_b4_rows_order_idx" ON "payload"."_research_sponsored_projects_v_version_b4_rows" USING btree ("_order");
  CREATE INDEX "_research_sponsored_projects_v_version_b4_rows_parent_id_idx" ON "payload"."_research_sponsored_projects_v_version_b4_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_sponsored_projects_v_version_b7_items_order_idx" ON "payload"."_research_sponsored_projects_v_version_b7_items" USING btree ("_order");
  CREATE INDEX "_research_sponsored_projects_v_version_b7_items_parent_id_idx" ON "payload"."_research_sponsored_projects_v_version_b7_items" USING btree ("_parent_id");
  CREATE INDEX "_research_sponsored_projects_v_version_version__status_idx" ON "payload"."_research_sponsored_projects_v" USING btree ("version__status");
  CREATE INDEX "_research_sponsored_projects_v_created_at_idx" ON "payload"."_research_sponsored_projects_v" USING btree ("created_at");
  CREATE INDEX "_research_sponsored_projects_v_updated_at_idx" ON "payload"."_research_sponsored_projects_v" USING btree ("updated_at");
  CREATE INDEX "_research_sponsored_projects_v_latest_idx" ON "payload"."_research_sponsored_projects_v" USING btree ("latest");
  CREATE INDEX "research_publications_b3_items_order_idx" ON "payload"."research_publications_b3_items" USING btree ("_order");
  CREATE INDEX "research_publications_b3_items_parent_id_idx" ON "payload"."research_publications_b3_items" USING btree ("_parent_id");
  CREATE INDEX "research_publications_b5_columns_order_idx" ON "payload"."research_publications_b5_columns" USING btree ("_order");
  CREATE INDEX "research_publications_b5_columns_parent_id_idx" ON "payload"."research_publications_b5_columns" USING btree ("_parent_id");
  CREATE INDEX "research_publications_b5_rows_order_idx" ON "payload"."research_publications_b5_rows" USING btree ("_order");
  CREATE INDEX "research_publications_b5_rows_parent_id_idx" ON "payload"."research_publications_b5_rows" USING btree ("_parent_id");
  CREATE INDEX "research_publications__status_idx" ON "payload"."research_publications" USING btree ("_status");
  CREATE INDEX "_research_patents_v_version_b1_items_order_idx" ON "payload"."_research_patents_v_version_b1_items" USING btree ("_order");
  CREATE INDEX "_research_patents_v_version_b1_items_parent_id_idx" ON "payload"."_research_patents_v_version_b1_items" USING btree ("_parent_id");
  CREATE INDEX "_research_patents_v_version_b3_columns_order_idx" ON "payload"."_research_patents_v_version_b3_columns" USING btree ("_order");
  CREATE INDEX "_research_patents_v_version_b3_columns_parent_id_idx" ON "payload"."_research_patents_v_version_b3_columns" USING btree ("_parent_id");
  CREATE INDEX "_research_patents_v_version_b3_rows_order_idx" ON "payload"."_research_patents_v_version_b3_rows" USING btree ("_order");
  CREATE INDEX "_research_patents_v_version_b3_rows_parent_id_idx" ON "payload"."_research_patents_v_version_b3_rows" USING btree ("_parent_id");
  CREATE INDEX "_research_patents_v_version_b5_items_order_idx" ON "payload"."_research_patents_v_version_b5_items" USING btree ("_order");
  CREATE INDEX "_research_patents_v_version_b5_items_parent_id_idx" ON "payload"."_research_patents_v_version_b5_items" USING btree ("_parent_id");
  CREATE INDEX "_research_patents_v_version_b8_items_order_idx" ON "payload"."_research_patents_v_version_b8_items" USING btree ("_order");
  CREATE INDEX "_research_patents_v_version_b8_items_parent_id_idx" ON "payload"."_research_patents_v_version_b8_items" USING btree ("_parent_id");
  CREATE INDEX "_research_patents_v_version_version__status_idx" ON "payload"."_research_patents_v" USING btree ("version__status");
  CREATE INDEX "_research_patents_v_created_at_idx" ON "payload"."_research_patents_v" USING btree ("created_at");
  CREATE INDEX "_research_patents_v_updated_at_idx" ON "payload"."_research_patents_v" USING btree ("updated_at");
  CREATE INDEX "_research_patents_v_latest_idx" ON "payload"."_research_patents_v" USING btree ("latest");
  CREATE INDEX "research_entrepreneurship_b5_items_order_idx" ON "payload"."research_entrepreneurship_b5_items" USING btree ("_order");
  CREATE INDEX "research_entrepreneurship_b5_items_parent_id_idx" ON "payload"."research_entrepreneurship_b5_items" USING btree ("_parent_id");
  CREATE INDEX "research_entrepreneurship__status_idx" ON "payload"."research_entrepreneurship" USING btree ("_status");
  CREATE INDEX "_clubs_index_v_version_stats_order_idx" ON "payload"."_clubs_index_v_version_stats" USING btree ("_order");
  CREATE INDEX "_clubs_index_v_version_stats_parent_id_idx" ON "payload"."_clubs_index_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_clubs_index_v_version_version__status_idx" ON "payload"."_clubs_index_v" USING btree ("version__status");
  CREATE INDEX "_clubs_index_v_created_at_idx" ON "payload"."_clubs_index_v" USING btree ("created_at");
  CREATE INDEX "_clubs_index_v_updated_at_idx" ON "payload"."_clubs_index_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_index_v_latest_idx" ON "payload"."_clubs_index_v" USING btree ("latest");
  CREATE INDEX "clubs_events_events_order_idx" ON "payload"."clubs_events_events" USING btree ("_order");
  CREATE INDEX "clubs_events_events_parent_id_idx" ON "payload"."clubs_events_events" USING btree ("_parent_id");
  CREATE INDEX "clubs_events__status_idx" ON "payload"."clubs_events" USING btree ("_status");
  CREATE INDEX "_clubs_detail_v_version_version__status_idx" ON "payload"."_clubs_detail_v" USING btree ("version__status");
  CREATE INDEX "_clubs_detail_v_created_at_idx" ON "payload"."_clubs_detail_v" USING btree ("created_at");
  CREATE INDEX "_clubs_detail_v_updated_at_idx" ON "payload"."_clubs_detail_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_detail_v_latest_idx" ON "payload"."_clubs_detail_v" USING btree ("latest");
  CREATE INDEX "clubs_apex_facts_order_idx" ON "payload"."clubs_apex_facts" USING btree ("_order");
  CREATE INDEX "clubs_apex_facts_parent_id_idx" ON "payload"."clubs_apex_facts" USING btree ("_parent_id");
  CREATE INDEX "clubs_apex_domains_order_idx" ON "payload"."clubs_apex_domains" USING btree ("_order");
  CREATE INDEX "clubs_apex_domains_parent_id_idx" ON "payload"."clubs_apex_domains" USING btree ("_parent_id");
  CREATE INDEX "clubs_apex_collection_order_idx" ON "payload"."clubs_apex_collection" USING btree ("_order");
  CREATE INDEX "clubs_apex_collection_parent_id_idx" ON "payload"."clubs_apex_collection" USING btree ("_parent_id");
  CREATE INDEX "clubs_apex_memories_order_idx" ON "payload"."clubs_apex_memories" USING btree ("_order");
  CREATE INDEX "clubs_apex_memories_parent_id_idx" ON "payload"."clubs_apex_memories" USING btree ("_parent_id");
  CREATE INDEX "clubs_apex__status_idx" ON "payload"."clubs_apex" USING btree ("_status");
  CREATE INDEX "_clubs_code_v_version_facts_order_idx" ON "payload"."_clubs_code_v_version_facts" USING btree ("_order");
  CREATE INDEX "_clubs_code_v_version_facts_parent_id_idx" ON "payload"."_clubs_code_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_code_v_version_domains_order_idx" ON "payload"."_clubs_code_v_version_domains" USING btree ("_order");
  CREATE INDEX "_clubs_code_v_version_domains_parent_id_idx" ON "payload"."_clubs_code_v_version_domains" USING btree ("_parent_id");
  CREATE INDEX "_clubs_code_v_version_collection_order_idx" ON "payload"."_clubs_code_v_version_collection" USING btree ("_order");
  CREATE INDEX "_clubs_code_v_version_collection_parent_id_idx" ON "payload"."_clubs_code_v_version_collection" USING btree ("_parent_id");
  CREATE INDEX "_clubs_code_v_version_memories_order_idx" ON "payload"."_clubs_code_v_version_memories" USING btree ("_order");
  CREATE INDEX "_clubs_code_v_version_memories_parent_id_idx" ON "payload"."_clubs_code_v_version_memories" USING btree ("_parent_id");
  CREATE INDEX "_clubs_code_v_version_version__status_idx" ON "payload"."_clubs_code_v" USING btree ("version__status");
  CREATE INDEX "_clubs_code_v_created_at_idx" ON "payload"."_clubs_code_v" USING btree ("created_at");
  CREATE INDEX "_clubs_code_v_updated_at_idx" ON "payload"."_clubs_code_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_code_v_latest_idx" ON "payload"."_clubs_code_v" USING btree ("latest");
  CREATE INDEX "_clubs_cie_v_version_about_facts_order_idx" ON "payload"."_clubs_cie_v_version_about_facts" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_about_facts_parent_id_idx" ON "payload"."_clubs_cie_v_version_about_facts" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_about_paragraphs_order_idx" ON "payload"."_clubs_cie_v_version_about_paragraphs" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_about_paragraphs_parent_id_idx" ON "payload"."_clubs_cie_v_version_about_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_vision_blocks_order_idx" ON "payload"."_clubs_cie_v_version_vision_blocks" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_vision_blocks_parent_id_idx" ON "payload"."_clubs_cie_v_version_vision_blocks" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_pillars_order_idx" ON "payload"."_clubs_cie_v_version_pillars" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_pillars_parent_id_idx" ON "payload"."_clubs_cie_v_version_pillars" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_rooms_order_idx" ON "payload"."_clubs_cie_v_version_rooms" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_rooms_parent_id_idx" ON "payload"."_clubs_cie_v_version_rooms" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_events_order_idx" ON "payload"."_clubs_cie_v_version_events" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_events_parent_id_idx" ON "payload"."_clubs_cie_v_version_events" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_facilities_order_idx" ON "payload"."_clubs_cie_v_version_facilities" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_facilities_parent_id_idx" ON "payload"."_clubs_cie_v_version_facilities" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_stats_order_idx" ON "payload"."_clubs_cie_v_version_stats" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_stats_parent_id_idx" ON "payload"."_clubs_cie_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_values_order_idx" ON "payload"."_clubs_cie_v_version_values" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_values_parent_id_idx" ON "payload"."_clubs_cie_v_version_values" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_gallery_order_idx" ON "payload"."_clubs_cie_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_gallery_parent_id_idx" ON "payload"."_clubs_cie_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_emails_order_idx" ON "payload"."_clubs_cie_v_version_emails" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_emails_parent_id_idx" ON "payload"."_clubs_cie_v_version_emails" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_socials_order_idx" ON "payload"."_clubs_cie_v_version_socials" USING btree ("_order");
  CREATE INDEX "_clubs_cie_v_version_socials_parent_id_idx" ON "payload"."_clubs_cie_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_clubs_cie_v_version_version__status_idx" ON "payload"."_clubs_cie_v" USING btree ("version__status");
  CREATE INDEX "_clubs_cie_v_created_at_idx" ON "payload"."_clubs_cie_v" USING btree ("created_at");
  CREATE INDEX "_clubs_cie_v_updated_at_idx" ON "payload"."_clubs_cie_v" USING btree ("updated_at");
  CREATE INDEX "_clubs_cie_v_latest_idx" ON "payload"."_clubs_cie_v" USING btree ("latest");
  CREATE INDEX "_student_life_facilities_v_version_facilities_order_idx" ON "payload"."_student_life_facilities_v_version_facilities" USING btree ("_order");
  CREATE INDEX "_student_life_facilities_v_version_facilities_parent_id_idx" ON "payload"."_student_life_facilities_v_version_facilities" USING btree ("_parent_id");
  CREATE INDEX "_student_life_facilities_v_version_photos_order_idx" ON "payload"."_student_life_facilities_v_version_photos" USING btree ("_order");
  CREATE INDEX "_student_life_facilities_v_version_photos_parent_id_idx" ON "payload"."_student_life_facilities_v_version_photos" USING btree ("_parent_id");
  CREATE INDEX "_student_life_facilities_v_version_version__status_idx" ON "payload"."_student_life_facilities_v" USING btree ("version__status");
  CREATE INDEX "_student_life_facilities_v_created_at_idx" ON "payload"."_student_life_facilities_v" USING btree ("created_at");
  CREATE INDEX "_student_life_facilities_v_updated_at_idx" ON "payload"."_student_life_facilities_v" USING btree ("updated_at");
  CREATE INDEX "_student_life_facilities_v_latest_idx" ON "payload"."_student_life_facilities_v" USING btree ("latest");
  CREATE INDEX "_student_life_discover_mlr_v_version_locations_order_idx" ON "payload"."_student_life_discover_mlr_v_version_locations" USING btree ("_order");
  CREATE INDEX "_student_life_discover_mlr_v_version_locations_parent_id_idx" ON "payload"."_student_life_discover_mlr_v_version_locations" USING btree ("_parent_id");
  CREATE INDEX "_student_life_discover_mlr_v_version_version__status_idx" ON "payload"."_student_life_discover_mlr_v" USING btree ("version__status");
  CREATE INDEX "_student_life_discover_mlr_v_created_at_idx" ON "payload"."_student_life_discover_mlr_v" USING btree ("created_at");
  CREATE INDEX "_student_life_discover_mlr_v_updated_at_idx" ON "payload"."_student_life_discover_mlr_v" USING btree ("updated_at");
  CREATE INDEX "_student_life_discover_mlr_v_latest_idx" ON "payload"."_student_life_discover_mlr_v" USING btree ("latest");
  CREATE INDEX "departments_objectives_peos_order_idx" ON "payload"."departments_objectives_peos" USING btree ("_order");
  CREATE INDEX "departments_objectives_peos_parent_id_idx" ON "payload"."departments_objectives_peos" USING btree ("_parent_id");
  CREATE INDEX "departments_objectives__status_idx" ON "payload"."departments_objectives" USING btree ("_status");
  CREATE INDEX "_departments_intake_v_version_intake_order_idx" ON "payload"."_departments_intake_v_version_intake" USING btree ("_order");
  CREATE INDEX "_departments_intake_v_version_intake_parent_id_idx" ON "payload"."_departments_intake_v_version_intake" USING btree ("_parent_id");
  CREATE INDEX "_departments_intake_v_version_version__status_idx" ON "payload"."_departments_intake_v" USING btree ("version__status");
  CREATE INDEX "_departments_intake_v_created_at_idx" ON "payload"."_departments_intake_v" USING btree ("created_at");
  CREATE INDEX "_departments_intake_v_updated_at_idx" ON "payload"."_departments_intake_v" USING btree ("updated_at");
  CREATE INDEX "_departments_intake_v_latest_idx" ON "payload"."_departments_intake_v" USING btree ("latest");
  CREATE INDEX "departments_committees_committees_order_idx" ON "payload"."departments_committees_committees" USING btree ("_order");
  CREATE INDEX "departments_committees_committees_parent_id_idx" ON "payload"."departments_committees_committees" USING btree ("_parent_id");
  CREATE INDEX "departments_committees__status_idx" ON "payload"."departments_committees" USING btree ("_status");
  CREATE INDEX "_departments_labels_v_version_obe_items_order_idx" ON "payload"."_departments_labels_v_version_obe_items" USING btree ("_order");
  CREATE INDEX "_departments_labels_v_version_obe_items_parent_id_idx" ON "payload"."_departments_labels_v_version_obe_items" USING btree ("_parent_id");
  CREATE INDEX "_departments_labels_v_version_version__status_idx" ON "payload"."_departments_labels_v" USING btree ("version__status");
  CREATE INDEX "_departments_labels_v_created_at_idx" ON "payload"."_departments_labels_v" USING btree ("created_at");
  CREATE INDEX "_departments_labels_v_updated_at_idx" ON "payload"."_departments_labels_v" USING btree ("updated_at");
  CREATE INDEX "_departments_labels_v_latest_idx" ON "payload"."_departments_labels_v" USING btree ("latest");
  CREATE INDEX "syllabus_cse_ds_courses_order_idx" ON "payload"."syllabus_cse_ds_courses" USING btree ("_order");
  CREATE INDEX "syllabus_cse_ds_courses_parent_id_idx" ON "payload"."syllabus_cse_ds_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_cse_ds_older_courses_order_idx" ON "payload"."syllabus_cse_ds_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_cse_ds_older_courses_parent_id_idx" ON "payload"."syllabus_cse_ds_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_cse_ds__status_idx" ON "payload"."syllabus_cse_ds" USING btree ("_status");
  CREATE INDEX "_syllabus_ece_v_version_courses_order_idx" ON "payload"."_syllabus_ece_v_version_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_ece_v_version_courses_parent_id_idx" ON "payload"."_syllabus_ece_v_version_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_ece_v_version_older_courses_order_idx" ON "payload"."_syllabus_ece_v_version_older_courses" USING btree ("_order");
  CREATE INDEX "_syllabus_ece_v_version_older_courses_parent_id_idx" ON "payload"."_syllabus_ece_v_version_older_courses" USING btree ("_parent_id");
  CREATE INDEX "_syllabus_ece_v_version_version__status_idx" ON "payload"."_syllabus_ece_v" USING btree ("version__status");
  CREATE INDEX "_syllabus_ece_v_created_at_idx" ON "payload"."_syllabus_ece_v" USING btree ("created_at");
  CREATE INDEX "_syllabus_ece_v_updated_at_idx" ON "payload"."_syllabus_ece_v" USING btree ("updated_at");
  CREATE INDEX "_syllabus_ece_v_latest_idx" ON "payload"."_syllabus_ece_v" USING btree ("latest");
  CREATE INDEX "syllabus_aeronautical_courses_order_idx" ON "payload"."syllabus_aeronautical_courses" USING btree ("_order");
  CREATE INDEX "syllabus_aeronautical_courses_parent_id_idx" ON "payload"."syllabus_aeronautical_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_aeronautical_older_courses_order_idx" ON "payload"."syllabus_aeronautical_older_courses" USING btree ("_order");
  CREATE INDEX "syllabus_aeronautical_older_courses_parent_id_idx" ON "payload"."syllabus_aeronautical_older_courses" USING btree ("_parent_id");
  CREATE INDEX "syllabus_aeronautical__status_idx" ON "payload"."syllabus_aeronautical" USING btree ("_status");
  CREATE INDEX "admissions_mlrit_story_letters_order_idx" ON "payload"."admissions_mlrit_story_letters" USING btree ("_order");
  CREATE INDEX "admissions_mlrit_story_letters_parent_id_idx" ON "payload"."admissions_mlrit_story_letters" USING btree ("_parent_id");
  CREATE INDEX "admissions_mlrit_story__status_idx" ON "payload"."admissions_mlrit_story" USING btree ("_status");
  CREATE INDEX "_site_menu_v_version_menus_order_idx" ON "payload"."_site_menu_v_version_menus" USING btree ("_order");
  CREATE INDEX "_site_menu_v_version_menus_parent_id_idx" ON "payload"."_site_menu_v_version_menus" USING btree ("_parent_id");
  CREATE INDEX "_site_menu_v_version_links_order_idx" ON "payload"."_site_menu_v_version_links" USING btree ("_order");
  CREATE INDEX "_site_menu_v_version_links_parent_id_idx" ON "payload"."_site_menu_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_site_menu_v_version_clubs_order_idx" ON "payload"."_site_menu_v_version_clubs" USING btree ("_order");
  CREATE INDEX "_site_menu_v_version_clubs_parent_id_idx" ON "payload"."_site_menu_v_version_clubs" USING btree ("_parent_id");
  CREATE INDEX "_site_menu_v_version_version__status_idx" ON "payload"."_site_menu_v" USING btree ("version__status");
  CREATE INDEX "_site_menu_v_created_at_idx" ON "payload"."_site_menu_v" USING btree ("created_at");
  CREATE INDEX "_site_menu_v_updated_at_idx" ON "payload"."_site_menu_v" USING btree ("updated_at");
  CREATE INDEX "_site_menu_v_latest_idx" ON "payload"."_site_menu_v" USING btree ("latest");
  CREATE INDEX "_site_side_buttons_v_version_links_order_idx" ON "payload"."_site_side_buttons_v_version_links" USING btree ("_order");
  CREATE INDEX "_site_side_buttons_v_version_links_parent_id_idx" ON "payload"."_site_side_buttons_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_site_side_buttons_v_version_sub_popup_links_order_idx" ON "payload"."_site_side_buttons_v_version_sub_popup_links" USING btree ("_order");
  CREATE INDEX "_site_side_buttons_v_version_sub_popup_links_parent_id_idx" ON "payload"."_site_side_buttons_v_version_sub_popup_links" USING btree ("_parent_id");
  CREATE INDEX "_site_side_buttons_v_version_version__status_idx" ON "payload"."_site_side_buttons_v" USING btree ("version__status");
  CREATE INDEX "_site_side_buttons_v_created_at_idx" ON "payload"."_site_side_buttons_v" USING btree ("created_at");
  CREATE INDEX "_site_side_buttons_v_updated_at_idx" ON "payload"."_site_side_buttons_v" USING btree ("updated_at");
  CREATE INDEX "_site_side_buttons_v_latest_idx" ON "payload"."_site_side_buttons_v" USING btree ("latest");
  CREATE INDEX "about_messages_dean__status_idx" ON "payload"."about_messages_dean" USING btree ("_status");
  CREATE INDEX "admissions_how_to_apply_b2_items_order_idx" ON "payload"."admissions_how_to_apply_b2_items" USING btree ("_order");
  CREATE INDEX "admissions_how_to_apply_b2_items_parent_id_idx" ON "payload"."admissions_how_to_apply_b2_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_how_to_apply_b3_items_order_idx" ON "payload"."admissions_how_to_apply_b3_items" USING btree ("_order");
  CREATE INDEX "admissions_how_to_apply_b3_items_parent_id_idx" ON "payload"."admissions_how_to_apply_b3_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_how_to_apply_b4_items_order_idx" ON "payload"."admissions_how_to_apply_b4_items" USING btree ("_order");
  CREATE INDEX "admissions_how_to_apply_b4_items_parent_id_idx" ON "payload"."admissions_how_to_apply_b4_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_how_to_apply_b5_items_order_idx" ON "payload"."admissions_how_to_apply_b5_items" USING btree ("_order");
  CREATE INDEX "admissions_how_to_apply_b5_items_parent_id_idx" ON "payload"."admissions_how_to_apply_b5_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_how_to_apply__status_idx" ON "payload"."admissions_how_to_apply" USING btree ("_status");
  CREATE INDEX "admissions_eligibility_b2_items_order_idx" ON "payload"."admissions_eligibility_b2_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b2_items_parent_id_idx" ON "payload"."admissions_eligibility_b2_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility_b3_items_order_idx" ON "payload"."admissions_eligibility_b3_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b3_items_parent_id_idx" ON "payload"."admissions_eligibility_b3_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility_b4_items_order_idx" ON "payload"."admissions_eligibility_b4_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b4_items_parent_id_idx" ON "payload"."admissions_eligibility_b4_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility_b6_items_order_idx" ON "payload"."admissions_eligibility_b6_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b6_items_parent_id_idx" ON "payload"."admissions_eligibility_b6_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility_b8_items_order_idx" ON "payload"."admissions_eligibility_b8_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b8_items_parent_id_idx" ON "payload"."admissions_eligibility_b8_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility_b9_items_order_idx" ON "payload"."admissions_eligibility_b9_items" USING btree ("_order");
  CREATE INDEX "admissions_eligibility_b9_items_parent_id_idx" ON "payload"."admissions_eligibility_b9_items" USING btree ("_parent_id");
  CREATE INDEX "admissions_eligibility__status_idx" ON "payload"."admissions_eligibility" USING btree ("_status");
  CREATE INDEX "_campus_hostels_v_version_b2_items_order_idx" ON "payload"."_campus_hostels_v_version_b2_items" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b2_items_parent_id_idx" ON "payload"."_campus_hostels_v_version_b2_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b3_items_order_idx" ON "payload"."_campus_hostels_v_version_b3_items" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b3_items_parent_id_idx" ON "payload"."_campus_hostels_v_version_b3_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b4_items_order_idx" ON "payload"."_campus_hostels_v_version_b4_items" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b4_items_parent_id_idx" ON "payload"."_campus_hostels_v_version_b4_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b5_columns_order_idx" ON "payload"."_campus_hostels_v_version_b5_columns" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b5_columns_parent_id_idx" ON "payload"."_campus_hostels_v_version_b5_columns" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b5_rows_order_idx" ON "payload"."_campus_hostels_v_version_b5_rows" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b5_rows_parent_id_idx" ON "payload"."_campus_hostels_v_version_b5_rows" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b7_items_order_idx" ON "payload"."_campus_hostels_v_version_b7_items" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b7_items_parent_id_idx" ON "payload"."_campus_hostels_v_version_b7_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_b8_items_order_idx" ON "payload"."_campus_hostels_v_version_b8_items" USING btree ("_order");
  CREATE INDEX "_campus_hostels_v_version_b8_items_parent_id_idx" ON "payload"."_campus_hostels_v_version_b8_items" USING btree ("_parent_id");
  CREATE INDEX "_campus_hostels_v_version_version__status_idx" ON "payload"."_campus_hostels_v" USING btree ("version__status");
  CREATE INDEX "_campus_hostels_v_created_at_idx" ON "payload"."_campus_hostels_v" USING btree ("created_at");
  CREATE INDEX "_campus_hostels_v_updated_at_idx" ON "payload"."_campus_hostels_v" USING btree ("updated_at");
  CREATE INDEX "_campus_hostels_v_latest_idx" ON "payload"."_campus_hostels_v" USING btree ("latest");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "payload"."_home_testimonials_v_version_social_links" CASCADE;
  DROP TABLE "payload"."_placements_recruiters_v_version_names" CASCADE;
  DROP TABLE "payload"."_iqac_overview_v_version_mission_points" CASCADE;
  DROP TABLE "payload"."_iqac_feedback_v_version_links" CASCADE;
  DROP TABLE "payload"."examinations_certificates_certificate_list" CASCADE;
  DROP TABLE "payload"."examinations_coe_function_list" CASCADE;
  DROP TABLE "payload"."examinations_contact_contacts" CASCADE;
  DROP TABLE "payload"."about_overview_pillars" CASCADE;
  DROP TABLE "payload"."_about_vision_mission_v_version_mission_points" CASCADE;
  DROP TABLE "payload"."_academics_overview_v_version_programme_cards" CASCADE;
  DROP TABLE "payload"."admissions_fees_other_fees" CASCADE;
  DROP TABLE "payload"."_admissions_fees_v_version_payment_modes" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_placements_logos" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_innovation_links" CASCADE;
  DROP TABLE "payload"."admissions_why_mlrit_clubs_photos" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_placements_rows" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_innovation_gallery" CASCADE;
  DROP TABLE "payload"."_admissions_why_mlrit_v_version_clubs_list" CASCADE;
  DROP TABLE "payload"."chronicles_overview_brief_items" CASCADE;
  DROP TABLE "payload"."chronicles_overview_archive_stories" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_most_read_stories" CASCADE;
  DROP TABLE "payload"."_chronicles_overview_v_version_newsletters" CASCADE;
  DROP TABLE "payload"."examinations_downloads_calendar_list" CASCADE;
  DROP TABLE "payload"."_examinations_fee_results_v_version_steps" CASCADE;
  DROP TABLE "payload"."_examinations_pyqs_v_version_btech_papers" CASCADE;
  DROP TABLE "payload"."_examinations_regulations_v_version_document_list" CASCADE;
  DROP TABLE "payload"."examinations_timetable_internal_timetables" CASCADE;
  DROP TABLE "payload"."_iqac_naac_v_version_documents" CASCADE;
  DROP TABLE "payload"."_placements_global_certification_v_version_cert_cards" CASCADE;
  DROP TABLE "payload"."_placements_industry_readiness_v_version_branches" CASCADE;
  DROP TABLE "payload"."research_support_contacts" CASCADE;
  DROP TABLE "payload"."_student_life_overview_v_version_stats" CASCADE;
  DROP TABLE "payload"."admissions_overview_values_second_row" CASCADE;
  DROP TABLE "payload"."_admissions_overview_v_version_values_second_row" CASCADE;
  DROP TABLE "payload"."admissions_counselling_b_category_eligibility" CASCADE;
  DROP TABLE "payload"."_admissions_counselling_v_version_documents" CASCADE;
  DROP TABLE "payload"."admissions_support_faqs" CASCADE;
  DROP TABLE "payload"."_admissions_support_v_version_contacts" CASCADE;
  DROP TABLE "payload"."admissions_by_degree_programmes" CASCADE;
  DROP TABLE "payload"."examinations_syllabus_regulations" CASCADE;
  DROP TABLE "payload"."_examinations_syllabus_v_version_semesters" CASCADE;
  DROP TABLE "payload"."_placements_alumni_v_version_cards" CASCADE;
  DROP TABLE "payload"."site_faculty_profile_department_names" CASCADE;
  DROP TABLE "payload"."admissions_policies_reservation_rows" CASCADE;
  DROP TABLE "payload"."_admissions_policies_v_version_reservation_rows" CASCADE;
  DROP TABLE "payload"."iqac_minutes_documents" CASCADE;
  DROP TABLE "payload"."iqac_minutes" CASCADE;
  DROP TABLE "payload"."_about_financials_v_version_documents" CASCADE;
  DROP TABLE "payload"."_about_financials_v" CASCADE;
  DROP TABLE "payload"."_admissions_quick_nav_v_version_links" CASCADE;
  DROP TABLE "payload"."_admissions_quick_nav_v_version_section_links" CASCADE;
  DROP TABLE "payload"."_admissions_quick_nav_v" CASCADE;
  DROP TABLE "payload"."placements_shared_menu" CASCADE;
  DROP TABLE "payload"."placements_shared" CASCADE;
  DROP TABLE "payload"."research_about_rdc_paragraphs" CASCADE;
  DROP TABLE "payload"."research_about_rdc_stats" CASCADE;
  DROP TABLE "payload"."research_about_rdc" CASCADE;
  DROP TABLE "payload"."_research_areas_v_version_departments" CASCADE;
  DROP TABLE "payload"."_research_areas_v" CASCADE;
  DROP TABLE "payload"."_research_centers_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_research_centers_v_version_b6_items" CASCADE;
  DROP TABLE "payload"."_research_centers_v_version_b9_items" CASCADE;
  DROP TABLE "payload"."_research_centers_v" CASCADE;
  DROP TABLE "payload"."_research_sponsored_projects_v_version_b1_items" CASCADE;
  DROP TABLE "payload"."_research_sponsored_projects_v_version_b4_columns" CASCADE;
  DROP TABLE "payload"."_research_sponsored_projects_v_version_b4_rows" CASCADE;
  DROP TABLE "payload"."_research_sponsored_projects_v_version_b7_items" CASCADE;
  DROP TABLE "payload"."_research_sponsored_projects_v" CASCADE;
  DROP TABLE "payload"."research_publications_b3_items" CASCADE;
  DROP TABLE "payload"."research_publications_b5_columns" CASCADE;
  DROP TABLE "payload"."research_publications_b5_rows" CASCADE;
  DROP TABLE "payload"."research_publications" CASCADE;
  DROP TABLE "payload"."_research_patents_v_version_b1_items" CASCADE;
  DROP TABLE "payload"."_research_patents_v_version_b3_columns" CASCADE;
  DROP TABLE "payload"."_research_patents_v_version_b3_rows" CASCADE;
  DROP TABLE "payload"."_research_patents_v_version_b5_items" CASCADE;
  DROP TABLE "payload"."_research_patents_v_version_b8_items" CASCADE;
  DROP TABLE "payload"."_research_patents_v" CASCADE;
  DROP TABLE "payload"."research_entrepreneurship_b5_items" CASCADE;
  DROP TABLE "payload"."research_entrepreneurship" CASCADE;
  DROP TABLE "payload"."_clubs_index_v_version_stats" CASCADE;
  DROP TABLE "payload"."_clubs_index_v" CASCADE;
  DROP TABLE "payload"."clubs_events_events" CASCADE;
  DROP TABLE "payload"."clubs_events" CASCADE;
  DROP TABLE "payload"."_clubs_detail_v" CASCADE;
  DROP TABLE "payload"."clubs_apex_facts" CASCADE;
  DROP TABLE "payload"."clubs_apex_domains" CASCADE;
  DROP TABLE "payload"."clubs_apex_collection" CASCADE;
  DROP TABLE "payload"."clubs_apex_memories" CASCADE;
  DROP TABLE "payload"."clubs_apex" CASCADE;
  DROP TABLE "payload"."_clubs_code_v_version_facts" CASCADE;
  DROP TABLE "payload"."_clubs_code_v_version_domains" CASCADE;
  DROP TABLE "payload"."_clubs_code_v_version_collection" CASCADE;
  DROP TABLE "payload"."_clubs_code_v_version_memories" CASCADE;
  DROP TABLE "payload"."_clubs_code_v" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_about_facts" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_about_paragraphs" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_vision_blocks" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_pillars" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_rooms" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_events" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_facilities" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_stats" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_values" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_gallery" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_emails" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v_version_socials" CASCADE;
  DROP TABLE "payload"."_clubs_cie_v" CASCADE;
  DROP TABLE "payload"."_student_life_facilities_v_version_facilities" CASCADE;
  DROP TABLE "payload"."_student_life_facilities_v_version_photos" CASCADE;
  DROP TABLE "payload"."_student_life_facilities_v" CASCADE;
  DROP TABLE "payload"."_student_life_discover_mlr_v_version_locations" CASCADE;
  DROP TABLE "payload"."_student_life_discover_mlr_v" CASCADE;
  DROP TABLE "payload"."departments_objectives_peos" CASCADE;
  DROP TABLE "payload"."departments_objectives" CASCADE;
  DROP TABLE "payload"."_departments_intake_v_version_intake" CASCADE;
  DROP TABLE "payload"."_departments_intake_v" CASCADE;
  DROP TABLE "payload"."departments_committees_committees" CASCADE;
  DROP TABLE "payload"."departments_committees" CASCADE;
  DROP TABLE "payload"."_departments_labels_v_version_obe_items" CASCADE;
  DROP TABLE "payload"."_departments_labels_v" CASCADE;
  DROP TABLE "payload"."syllabus_cse_ds_courses" CASCADE;
  DROP TABLE "payload"."syllabus_cse_ds_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_cse_ds" CASCADE;
  DROP TABLE "payload"."_syllabus_ece_v_version_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_ece_v_version_older_courses" CASCADE;
  DROP TABLE "payload"."_syllabus_ece_v" CASCADE;
  DROP TABLE "payload"."syllabus_aeronautical_courses" CASCADE;
  DROP TABLE "payload"."syllabus_aeronautical_older_courses" CASCADE;
  DROP TABLE "payload"."syllabus_aeronautical" CASCADE;
  DROP TABLE "payload"."admissions_mlrit_story_letters" CASCADE;
  DROP TABLE "payload"."admissions_mlrit_story" CASCADE;
  DROP TABLE "payload"."_site_menu_v_version_menus" CASCADE;
  DROP TABLE "payload"."_site_menu_v_version_links" CASCADE;
  DROP TABLE "payload"."_site_menu_v_version_clubs" CASCADE;
  DROP TABLE "payload"."_site_menu_v" CASCADE;
  DROP TABLE "payload"."_site_side_buttons_v_version_links" CASCADE;
  DROP TABLE "payload"."_site_side_buttons_v_version_sub_popup_links" CASCADE;
  DROP TABLE "payload"."_site_side_buttons_v" CASCADE;
  DROP TABLE "payload"."about_messages_dean" CASCADE;
  DROP TABLE "payload"."admissions_how_to_apply_b2_items" CASCADE;
  DROP TABLE "payload"."admissions_how_to_apply_b3_items" CASCADE;
  DROP TABLE "payload"."admissions_how_to_apply_b4_items" CASCADE;
  DROP TABLE "payload"."admissions_how_to_apply_b5_items" CASCADE;
  DROP TABLE "payload"."admissions_how_to_apply" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b2_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b3_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b4_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b6_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b8_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility_b9_items" CASCADE;
  DROP TABLE "payload"."admissions_eligibility" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b2_items" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b3_items" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b4_items" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b5_columns" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b5_rows" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b7_items" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v_version_b8_items" CASCADE;
  DROP TABLE "payload"."_campus_hostels_v" CASCADE;
  DROP TYPE "payload"."enum_iqac_minutes_status";
  DROP TYPE "payload"."enum__about_financials_v_version_status";
  DROP TYPE "payload"."enum__admissions_quick_nav_v_version_status";
  DROP TYPE "payload"."enum_placements_shared_status";
  DROP TYPE "payload"."enum_research_about_rdc_status";
  DROP TYPE "payload"."enum__research_areas_v_version_status";
  DROP TYPE "payload"."enum__research_centers_v_version_status";
  DROP TYPE "payload"."enum__research_sponsored_projects_v_version_status";
  DROP TYPE "payload"."enum_research_publications_status";
  DROP TYPE "payload"."enum__research_patents_v_version_status";
  DROP TYPE "payload"."enum_research_entrepreneurship_status";
  DROP TYPE "payload"."enum__clubs_index_v_version_status";
  DROP TYPE "payload"."enum_clubs_events_status";
  DROP TYPE "payload"."enum__clubs_detail_v_version_status";
  DROP TYPE "payload"."enum_clubs_apex_status";
  DROP TYPE "payload"."enum__clubs_code_v_version_status";
  DROP TYPE "payload"."enum__clubs_cie_v_version_status";
  DROP TYPE "payload"."enum__student_life_facilities_v_version_status";
  DROP TYPE "payload"."enum__student_life_discover_mlr_v_version_status";
  DROP TYPE "payload"."enum_departments_objectives_status";
  DROP TYPE "payload"."enum__departments_intake_v_version_status";
  DROP TYPE "payload"."enum_departments_committees_status";
  DROP TYPE "payload"."enum__departments_labels_v_version_status";
  DROP TYPE "payload"."enum_syllabus_cse_ds_status";
  DROP TYPE "payload"."enum__syllabus_ece_v_version_status";
  DROP TYPE "payload"."enum_syllabus_aeronautical_status";
  DROP TYPE "payload"."enum_admissions_mlrit_story_status";
  DROP TYPE "payload"."enum__site_menu_v_version_status";
  DROP TYPE "payload"."enum__site_side_buttons_v_version_status";
  DROP TYPE "payload"."enum_about_messages_dean_status";
  DROP TYPE "payload"."enum_admissions_how_to_apply_status";
  DROP TYPE "payload"."enum_admissions_eligibility_status";
  DROP TYPE "payload"."enum__campus_hostels_v_version_status";`)
}
