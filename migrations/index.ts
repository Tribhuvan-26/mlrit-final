import * as migration_20261006_083430_initial from './20261006_083430_initial';
import * as migration_20261006_084423_gallery_columns from './20261006_084423_gallery_columns';
import * as migration_20261019_061412_s3_storage from './20261019_061412_s3_storage';
import * as migration_20261104_125754_examinations_circulars_media from './20261104_125754_examinations_circulars_media';
import * as migration_20261110_062720_faculty_cms from './20261110_062720_faculty_cms';
import * as migration_20261110_faculty_seed from './20261110_faculty_seed';
import * as migration_20261110_october_circulars from './20261110_october_circulars';
import * as migration_20261118_harika_patnala_full_profile from './20261118_harika_patnala_full_profile';
import * as migration_20261121_084009_banners_schedule from './20261121_084009_banners_schedule';
import * as migration_20261121_095346_research_downloads from './20261121_095346_research_downloads';
import * as migration_20261121_095759_admin_faculty_permission from './20261121_095759_admin_faculty_permission';
import * as migration_20261121_banners_seed from './20261121_banners_seed';
import * as migration_20261121_research_downloads_seed from './20261121_research_downloads_seed';
import * as migration_20261208_csit_it_faculty_profiles from './20261208_csit_it_faculty_profiles';
import * as migration_20261208_faculty_sheet_sync from './20261208_faculty_sheet_sync';
import * as migration_20261211_prameela_naga_profile from './20261211_prameela_naga_profile';
import * as migration_20261215_freshman_programme_card from './20261215_freshman_programme_card';
import * as migration_20261228_141626_about_pages_cms from './20261228_141626_about_pages_cms';
import * as migration_20261228_142206_cookies_and_login_lockout from './20261228_142206_cookies_and_login_lockout';
import * as migration_20261228_154154_cms_all_pages_1 from './20261228_154154_cms_all_pages_1';
import * as migration_20261228_154154_cms_all_pages_2 from './20261228_154154_cms_all_pages_2';
import * as migration_20261228_154154_cms_all_pages_3 from './20261228_154154_cms_all_pages_3';
import * as migration_20261228_154154_cms_all_pages_4 from './20261228_154154_cms_all_pages_4';
import * as migration_20261228_154154_cms_all_pages_5 from './20261228_154154_cms_all_pages_5';
import * as migration_20261228_160000_fill_saved_sections from './20261228_160000_fill_saved_sections';
import * as migration_20261228_about_pages_seed from './20261228_about_pages_seed';
import * as migration_20261228_cookies_seed from './20261228_cookies_seed';

export const migrations = [
  {
    up: migration_20261006_083430_initial.up,
    down: migration_20261006_083430_initial.down,
    name: '20261006_083430_initial',
  },
  {
    up: migration_20261006_084423_gallery_columns.up,
    down: migration_20261006_084423_gallery_columns.down,
    name: '20261006_084423_gallery_columns',
  },
  {
    up: migration_20261019_061412_s3_storage.up,
    down: migration_20261019_061412_s3_storage.down,
    name: '20261019_061412_s3_storage',
  },
  {
    up: migration_20261104_125754_examinations_circulars_media.up,
    down: migration_20261104_125754_examinations_circulars_media.down,
    name: '20261104_125754_examinations_circulars_media',
  },
  {
    up: migration_20261110_062720_faculty_cms.up,
    down: migration_20261110_062720_faculty_cms.down,
    name: '20261110_062720_faculty_cms',
  },
  {
    up: migration_20261110_faculty_seed.up,
    down: migration_20261110_faculty_seed.down,
    name: '20261110_faculty_seed',
  },
  {
    up: migration_20261110_october_circulars.up,
    down: migration_20261110_october_circulars.down,
    name: '20261110_october_circulars',
  },
  {
    up: migration_20261118_harika_patnala_full_profile.up,
    down: migration_20261118_harika_patnala_full_profile.down,
    name: '20261118_harika_patnala_full_profile',
  },
  {
    up: migration_20261121_084009_banners_schedule.up,
    down: migration_20261121_084009_banners_schedule.down,
    name: '20261121_084009_banners_schedule',
  },
  {
    up: migration_20261121_095346_research_downloads.up,
    down: migration_20261121_095346_research_downloads.down,
    name: '20261121_095346_research_downloads',
  },
  {
    up: migration_20261121_095759_admin_faculty_permission.up,
    down: migration_20261121_095759_admin_faculty_permission.down,
    name: '20261121_095759_admin_faculty_permission',
  },
  {
    up: migration_20261121_banners_seed.up,
    down: migration_20261121_banners_seed.down,
    name: '20261121_banners_seed',
  },
  {
    up: migration_20261121_research_downloads_seed.up,
    down: migration_20261121_research_downloads_seed.down,
    name: '20261121_research_downloads_seed',
  },
  {
    up: migration_20261208_csit_it_faculty_profiles.up,
    down: migration_20261208_csit_it_faculty_profiles.down,
    name: '20261208_csit_it_faculty_profiles',
  },
  {
    up: migration_20261208_faculty_sheet_sync.up,
    down: migration_20261208_faculty_sheet_sync.down,
    name: '20261208_faculty_sheet_sync',
  },
  {
    up: migration_20261211_prameela_naga_profile.up,
    down: migration_20261211_prameela_naga_profile.down,
    name: '20261211_prameela_naga_profile',
  },
  {
    up: migration_20261215_freshman_programme_card.up,
    down: migration_20261215_freshman_programme_card.down,
    name: '20261215_freshman_programme_card',
  },
  {
    up: migration_20261228_141626_about_pages_cms.up,
    down: migration_20261228_141626_about_pages_cms.down,
    name: '20261228_141626_about_pages_cms',
  },
  {
    up: migration_20261228_142206_cookies_and_login_lockout.up,
    down: migration_20261228_142206_cookies_and_login_lockout.down,
    name: '20261228_142206_cookies_and_login_lockout',
  },
  {
    up: migration_20261228_154154_cms_all_pages_1.up,
    down: migration_20261228_154154_cms_all_pages_1.down,
    name: '20261228_154154_cms_all_pages_1',
  },
  {
    up: migration_20261228_154154_cms_all_pages_2.up,
    down: migration_20261228_154154_cms_all_pages_2.down,
    name: '20261228_154154_cms_all_pages_2',
  },
  {
    up: migration_20261228_154154_cms_all_pages_3.up,
    down: migration_20261228_154154_cms_all_pages_3.down,
    name: '20261228_154154_cms_all_pages_3',
  },
  {
    up: migration_20261228_154154_cms_all_pages_4.up,
    down: migration_20261228_154154_cms_all_pages_4.down,
    name: '20261228_154154_cms_all_pages_4',
  },
  {
    up: migration_20261228_154154_cms_all_pages_5.up,
    down: migration_20261228_154154_cms_all_pages_5.down,
    name: '20261228_154154_cms_all_pages_5',
  },
  {
    up: migration_20261228_160000_fill_saved_sections.up,
    down: migration_20261228_160000_fill_saved_sections.down,
    name: '20261228_160000_fill_saved_sections',
  },
  {
    up: migration_20261228_about_pages_seed.up,
    down: migration_20261228_about_pages_seed.down,
    name: '20261228_about_pages_seed',
  },
  {
    up: migration_20261228_cookies_seed.up,
    down: migration_20261228_cookies_seed.down,
    name: '20261228_cookies_seed'
  },
];
