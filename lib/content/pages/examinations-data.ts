// Bundled copy of the examinations pages (see lib/content/auto.ts).

export const EXAM_MENU = {
  items: [
    { label: 'COE', link: '/examinations/coe' },
    { label: 'Circulars', link: '/examinations/circulars' },
    { label: 'Exam Fee & Results', link: '/examinations/fee-results' },
    { label: 'Student Verifications', link: '/examinations/student-verifications' },
    { label: 'Citizen Charter', link: '/examinations/citizen-charter' },
    { label: 'Application of Certificates', link: '/examinations/certificates' },
    { label: 'Downloads', link: '/examinations/downloads' },
    { label: 'PYQs', link: '/examinations/pyqs' },
    { label: 'Annual Reports', link: '/examinations/annual-reports' },
    { label: 'Contact Us', link: '/examinations/contact' },
  ],
};

export const COE = {
  sideLabel: 'COE',
  frameworkLead: 'OBE-driven',
  introText: 'As a UGC-autonomous institution since 2015, MLRIT designs and administers its own examination regulations, grading norms and academic policies — fully aligned with Outcome-Based Education (OBE) and the National Education Policy 2020.',
  facts: [
    { value: '2015', label: 'Year of autonomy' },
    { value: '4', label: 'Active regulations' },
    { value: '3', label: 'Programmes' },
    { value: 'OBE', label: 'Framework' },
  ],
  functionsLead: 'What the',
  functionLabel: 'Function',
  functionList: [
    { title: 'Examination Scheduling', description: 'Plans and announces Internal (CIE) and External (SEE) examination timetables for all programmes and regulations.' },
    { title: 'Results Processing', description: 'Tabulation, validation and publication of results on the MLRIT Exam Portal. Manages re-evaluation and re-totalling requests.' },
    { title: 'Grade Cards & Certificates', description: 'Issues grade cards, provisional certificates, transcripts, migration certificates and other official documents.' },
    { title: 'Regulations & Policy', description: 'Administers institutional academic regulations (R25, R22, MLR20, MLR18) and examination conduct policies.' },
    { title: 'Student Verifications', description: 'Authenticates degree and grade card credentials for employers, universities and government agencies.' },
    { title: 'Grievance Redressal', description: 'Resolves student grievances related to results, malpractice cases, attendance and examination irregularities.' },
  ],
  milestonesLead: 'Regulatory',
  milestoneList: [
    { year: '2015', event: 'Autonomous status conferred by UGC', note: 'MLRIT becomes the first private engineering college in Telangana to receive full autonomy.' },
    { year: '2018', event: 'First autonomous regulation: MLR18', note: 'Introduction of institution-specific B.Tech and M.Tech regulations — MLR18.' },
    { year: '2020', event: 'MLR20 regulation', note: 'Revised credit framework and bridge courses for lateral entry introduced under MLR20.' },
    { year: '2022', event: 'R22 regulation & OBE deep integration', note: 'Strengthened Outcome-Based Education framework, mandatory NEP 2020-aligned courses introduced.' },
    { year: '2025', event: 'R25 — current regulation', note: 'Latest regulation with enhanced industry integration, CBCS, and updated grading norms aligned with NEP 2020.' },
  ],
  profilePdf: '/examinations/coe-profile.pdf',
  contactLink: '/examinations/contact',
};

export const CIRCULARS = {
  sideLabel: 'Circulars',
  countUnit: 'Circulars',
  noteIntro: 'For queries about a specific circular, contact the COE office at',
  noteMiddle: 'or visit the',
  noteEnd: 'page.',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  contactLink: '/examinations/contact',
};

export const FEE_RESULTS = {
  sideLabel: 'Fee & Results',
  portalLink: 'https://exams.mlrinstitutions.ac.in/',
  stepsLead: 'Fee payment in',
  steps: [
    { number: '01', title: 'Open the Exam Portal', description: 'Go to exams.mlrinstitutions.ac.in and sign in with your MLRIT student credentials (roll number and date of birth).' },
    { number: '02', title: 'Navigate to Fee Payment', description: 'Under the Fee section, select the current semester and choose Regular or Supplementary examination fee as applicable.' },
    { number: '03', title: 'Pay Online', description: 'Fee payment is accepted via Net Banking, UPI, Debit / Credit Card through the integrated payment gateway.' },
    { number: '04', title: 'Download Receipt', description: 'After payment, download and save the fee receipt. Retain a copy for hall ticket collection and future reference.' },
  ],
  resultsLead: 'Checking your',
  resultsLink: 'https://exams.mlrinstitutions.ac.in/',
  contactLink: '/examinations/contact',
};

export const STUDENT_VERIFICATIONS = {
  sideLabel: 'Student Verifications',
  formPdf: '/examinations/student-verification.pdf',
  submitText: 'Submit the completed form in person at the COE office (Administrative Block) or send it by email to',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  useCases: [
    { title: 'Employment Verification', description: 'Employers verifying degree and grade card authenticity prior to joining.' },
    { title: 'Higher Studies (India)', description: 'Postgraduate admission requiring verified transcripts or degree certificates.' },
    { title: 'Abroad Applications', description: 'Foreign universities requiring WES, NACES or direct institution-to-institution verification.' },
    { title: 'Government Agencies', description: 'PSU or government service verifications requiring attested copies of degree and grade cards.' },
    { title: 'Background Checks', description: 'Third-party screening agencies conducting education background checks.' },
  ],
  wesNote: 'For WES or international credential evaluations, contact the COE office directly — additional supporting documents may be required. See the',
  officeLink: '/examinations/contact',
};

export const CITIZEN_CHARTER = {
  sideLabel: 'Citizen Charter',
  headingLead: 'What you can',
  charterPdf: '/examinations/citizen-charter.pdf',
  serviceList: [
    { service: 'Grade Card Issuance', description: 'Official grade cards issued after each semester result is published.', timeline: '30 working days after result declaration' },
    { service: 'Duplicate Grade Card', description: 'Issued on submission of completed form and prescribed fee.', timeline: '7 working days after application' },
    { service: 'Provisional Certificate', description: 'Issued to graduating students on clearance of dues and library NOC.', timeline: '15 working days after final semester result' },
    { service: 'Transcript', description: 'Official sealed transcript for employment or higher education.', timeline: '10 working days after application' },
    { service: 'Name Correction', description: 'Correction applied across all official records on submission of supporting documents.', timeline: '10 working days after verification' },
    { service: 'Re-evaluation', description: 'Applications accepted within the notified window after result declaration. Revised result published within 30 days.', timeline: 'Within the period specified in the notification' },
    { service: 'Student Verification', description: 'Authentication of degree and grade card credentials for external agencies.', timeline: '5–7 working days' },
    { service: 'Migration Certificate', description: 'Issued on submission of completed form and clearance of dues.', timeline: '15 working days after application' },
  ],
  escalateIntro: 'If a service is not delivered within the committed timeline, students may escalate by writing to',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  escalateOutro: 'with their application reference. The COE office will acknowledge within 2 working days and resolve within 10 working days of acknowledgement.',
  contactLink: '/examinations/contact',
};

export const CERTIFICATES = {
  sideLabel: 'Certificates',
  headingLead: 'Download the',
  introText: 'A single application form covers all certificate types. Select the certificate(s) you need, complete the form and submit it to the COE office in person or by email.',
  formPdf: '/examinations/apply-for-certificates.pdf',
  contactLink: '/examinations/contact',
  certificateList: [
    { title: 'Provisional Certificate', description: 'Issued to graduating students after clearing all dues and obtaining library NOC. Used for employment and PG admissions until the degree certificate is ready.', timeline: '15 working days after final semester result' },
    { title: 'Degree Certificate', description: 'The official degree conferred during the annual convocation. Students who cannot attend convocation may collect it from the administrative office.', timeline: 'Issued at/after convocation' },
    { title: 'Consolidated Grade Card', description: 'A single document listing all semester grades from I to VIII (B.Tech) or I to IV (M.Tech / MBA). Required for GATE, GRE, UPSC applications.', timeline: '10 working days' },
    { title: 'Official Transcript', description: 'Sealed, signed transcript for foreign universities, WES/NACES credential evaluators or employment abroad.', timeline: '10 working days' },
    { title: 'Migration Certificate', description: 'Required for students transferring to another university. Issued only after all dues are cleared.', timeline: '15 working days' },
    { title: 'Medium of Instruction (MOI) Letter', description: 'Certifies that the medium of instruction was English throughout the programme. Required for foreign university applications.', timeline: '5 working days' },
    { title: 'Duplicate Grade Card', description: 'Replacement for a lost or damaged grade card. Requires an affidavit and prescribed fee.', timeline: '7 working days' },
    { title: 'Name Correction', description: 'Correction of name in official records on submission of gazette notification or court affidavit.', timeline: '10 working days' },
  ],
  noteIntro: 'Submit your completed application at the COE office (Administrative Block) or email it to',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
};

export const DOWNLOADS = {
  sideLabel: 'Downloads',
  formsLead: 'Application',
  formList: [
    { badge: 'Form', label: 'CBT Application Form', description: 'Application form for Computer-Based Test enrolment.', pdf: '/examinations/cbt-form.pdf' },
    { badge: 'Form', label: 'Condonation of Attendance Form', description: 'Apply for attendance condonation before the semester examination.', pdf: 'https://files.mlrit.ac.in/uploads/Condonation_Form.pdf' },
    { badge: 'Form', label: 'Duplicate Grade Card', description: 'Request a duplicate copy of your grade card.', pdf: '/examinations/duplicate-grade-card.pdf' },
    { badge: 'Form', label: 'Name Correction Form', description: 'Submit a name correction request for official examination records.', pdf: '/examinations/name-correction.pdf' },
    { badge: 'Form', label: 'Plagiarism Check Form', description: 'Submit project reports or theses for plagiarism screening.', pdf: '/examinations/plagiarism-check.pdf' },
    { badge: 'Form', label: 'Re-Admission Form', description: 'Re-admission application for students rejoining after a gap.', pdf: '/examinations/readmission.pdf' },
    { badge: 'Form', label: 'Transcript Application', description: 'Official transcript request for foreign universities or employment.', pdf: '/examinations/transcript-form.pdf' },
  ],
  policyEyebrow: 'Policy & Instructions',
  policyLead: 'Policy',
  policyList: [
    { badge: 'Policy', label: 'Examination Policy', description: 'Institutional examination conduct, malpractice and grievance policy.', pdf: '/examinations/exam-policy.pdf' },
    { badge: 'Instructions', label: 'Important Instructions', description: 'Instructions for students appearing in semester examinations.', pdf: '/examinations/important-instructions.pdf' },
    { badge: 'Profile', label: 'COE Profile', description: 'Profile of the Controller of Examinations office and its functions.', pdf: '/examinations/coe-profile.pdf' },
  ],
  calendarsLead: 'Year-wise',
  calendarList: [
    { year: '2026–27', label: 'Academic Calendar 2026–27', description: 'Current academic year schedule — key dates, exam windows and holidays.', pdf: '/examinations/academic-calendar-2026-27.pdf', isCurrent: true },
    { year: '2025–26', label: 'Academic Calendar 2025–26', description: 'Previous academic year reference calendar.', pdf: '/examinations/academic-calendar-2025-26.pdf' },
    { year: '2024–25', label: 'Academic Calendar 2024–25', pdf: '/examinations/academic-calendar-2024-25.pdf' },
  ],
};

export const ANNUAL_REPORTS = {
  sideLabel: 'Annual Reports',
  headingLead: 'Year-wise',
  reportList: [
    { year: '2024–25', title: 'Annual Examination Report 2024–25', description: 'Summary of examination outcomes, pass rates, re-evaluation statistics and process improvements for A.Y. 2024–25.', link: '/examinations/contact', isExternal: false, isLatest: false },
    { year: '2023–24', title: 'Annual Examination Report 2023–24', description: 'Examination performance data, regulation-wise analysis and COE activity report for A.Y. 2023–24.', link: '/examinations/contact', isExternal: false, isLatest: false },
    { year: '2022–23', title: 'Annual Examination Report 2022–23', description: 'Transition to R22 regulation — performance overview, OBE alignment and examination infrastructure report.', link: '/examinations/contact', isExternal: false, isLatest: false },
  ],
  requestLabel: 'Request from COE →',
  requestExternal: 'Request Report ↗',
  noteIntro: 'Annual examination reports are available on request from the COE office. Contact',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  noteMiddle: 'or visit the',
  contactLink: '/examinations/contact',
  noteEnd: 'page.',
};

export const EXAM_CONTACT = {
  sideLabel: 'Contact Us',
  contacts: [
    { role: 'Controller of Examinations', name: 'Mr. G. Prabhakar Reddy', purpose: 'Examinations, results, timetables, regulations and certificates.', phone: '91009 63025', email: 'coe@mlrinstitutions.ac.in' },
    { role: 'General Enquiries', name: 'Examinations Office', purpose: 'Fee payments, re-evaluation applications and general exam queries.', phone: '1800 572 4363', isTollFree: true, email: 'coe@mlrinstitutions.ac.in' },
  ],
  tollFreeNote: '(Toll Free)',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  portalLink: 'https://exams.mlrinstitutions.ac.in/',
};

export const NOTIFICATIONS = {
  sideLabel: 'Notifications',
  countUnit: 'Notifications',
  headingLead: 'COE',
  notificationList: [
    { title: 'II B.Tech II Sem Regular/Supply & II B.Tech I Sem Supply — June 2026 Results & Revaluation (Last Date: 25-07-2026)', category: 'Results', date: 'July 2026', isNew: true, pdf: '/examinations/circulars/II-B.Tech.-II-Sem.-Regular-Supply-and-II-B.Tech.-I-Sem.-Supply-Examinations-June-2026-Results-Declaration-and-Revaluation-and-Last-Date-for-Revaluation-is-25-07-2026.pdf' },
    { title: 'I B.Tech II SEM — Verify CBT Marks in Autonomous Portal (Last Date: 25-07-2026)', category: 'Verification', date: 'July 2026', isNew: true, pdf: '/examinations/circulars/I-B.Tech.-II-SEM-Students-are-Verify-your-CBT-Marks-in-Autonomous-Portal-Last-Date-for-Verification-is-25-07-2026.pdf' },
    { title: 'Issue of Provisional Certificate and Consolidated Grade Memo — B.Tech 2022–26 Batch', category: 'Notice', date: 'July 2026', isNew: true, pdf: '/examinations/circulars/Issue-of-Provisional-Certificate-and-Consolidated-Grade-Memo-for-B.Tech-2022-26-Batch-Students.pdf' },
    { title: 'III & IV B.Tech I & II Sem — April 2026 Revaluation Results & Challenge Valuation', category: 'Revaluation', date: 'April 2026', pdf: '/examinations/circulars/III-and-IV-B.Tech.-I-and-II-Sem-Regular-and-Supply-Examinations-April-2026-Revaluation-Results-and-Opportunity-Challenge-Valuation.pdf' },
    { title: 'III & IV B.Tech II SEM — Verify CIE II and Final Internal Marks (Last Date: 21-04-2026)', category: 'Verification', date: 'April 2026', pdf: '/examinations/circulars/III-and-IV-B.Tech.-II-SEM-Students-are-Verify-your-CIE-II-and-Final-Internal-Marks-in-Autonomous-Portal-Last-Date-for-Verification-is-21-04-2026.pdf' },
    { title: 'III B.Tech I & II Sem Examination April 2026 — Results Declaration and Revaluation', category: 'Results', date: 'April 2026', pdf: '/examinations/circulars/III-B.Tech-I-and-II-Sem-Examionation-April-2026-Declaration-and-Revaluation.pdf' },
    { title: 'I B.Tech II SEM — Verify CIE II and Final Internal Marks (Last Date: 25-06-2026)', category: 'Verification', date: 'June 2026', pdf: '/examinations/circulars/I-B.Tech.-II-SEM-Students-are-Verify-your-CIE-II-and-Final-Internal-Marks-in-Autonomous-Portal-Last-Date-for-Verification-is-25-06-2026.pdf' },
    { title: 'I B.Tech II SEM — Verify CIE I Marks in Autonomous Portal (Last Date: 04-04-2026)', category: 'Verification', date: 'April 2026', pdf: '/examinations/circulars/I-B.TECH-II-SEM-Students-are-Verify-your-CIE-I-Marks-in-Autonomous-Portal-Last-Date-for-Verification-is-04-04-2026.pdf' },
    { title: 'I M.Tech & MBA I & II Semester — Feb 2026 Results Released & Revaluation Notification', category: 'Results', date: 'February 2026', pdf: '/examinations/circulars/I-M.Tech-and-MBA-I-and-II-Semester-Regular-and-Supple-Examinations-February-2026-Results-Released-Revaluation-Notification.pdf' },
    { title: 'One Time Chance Special Supply Examination Feb 2026 — Revaluation Results & Challenge Valuation', category: 'Revaluation', date: 'February 2026', pdf: '/examinations/circulars/One-Time-chance-Special-Supply-Examination-Feb-2026-Revaluation-Results-Opportunity-Challange-Valuation-1.pdf' },
    { title: 'Data Corrections Reminder — B.Tech, M.Tech & MBA Students (Verification of Student Details)', category: 'Notice', date: '2026', pdf: '/examinations/circulars/Data-Corrections-Reminder-for-B.Tech.-M.Tech.-and-MBA-Students-Verification-of-Student-Details.pdf' },
    { title: 'Issue of Provisional Certificate and Consolidated Grade Memo — B.Tech', category: 'Notice', date: '2026', pdf: '/examinations/circulars/Issue-of-PC-and-CGM-to-the-students-of-B.Tech..pdf' },
  ],
  noteIntro: 'For direct enquiries regarding a specific notification, email the COE office at',
  emailLink: 'mailto:coe@mlrinstitutions.ac.in',
  noteMiddle: 'or call',
  phone: '91009 63025',
  phoneLink: 'tel:+919100963025',
};

export const REGULATIONS = {
  sideLabel: 'Regulations',
  regulationList: [
    { code: 'R25', title: 'Regulation 2025', years: '2025 intake onwards', status: 'Current', summary: 'The latest autonomous regulation introduced for the 2025 intake. Built on Outcome-Based Education (OBE) with enhanced industry integration, choice-based credit system (CBCS), and updated grading norms aligned with NEP 2020.' },
    { code: 'R22', title: 'Regulation 2022', years: '2022 – 2024 intake', status: 'Active', summary: 'Introduced for the 2022 batch with a strengthened OBE framework, revised credit distribution, and new mandatory courses on environmental science, gender sensitization and the constitution of India.' },
    { code: 'MLR20', title: 'MLR Regulation 2020', years: '2020 – 2021 intake', status: 'Active', summary: 'Autonomous regulation introduced in 2020 during the transition to full autonomy. Features a revised credit system, updated elective structure and new bridge courses for lateral entry students.' },
    { code: 'MLR18', title: 'MLR Regulation 2018', years: '2018 – 2019 intake', status: 'Phasing Out', summary: 'The first regulation issued after UGC autonomous status was conferred in 2015, implemented for the 2018 batch. Students under this regulation are in their final years; regulations remain available for reference and re-examination purposes.' },
  ],
  documentList: [
    { regulation: 'R25', badge: 'B.Tech', label: 'B.Tech Regulations (R25)', description: 'Credit framework, promotion rules, CIE + SEE weightage, and grading policy for undergraduate programmes.', pdf: '/examinations/btech-regulations-r25.pdf' },
    { regulation: 'R25', badge: 'M.Tech', label: 'M.Tech Regulations (R25)', description: 'Course structure, minimum credits, thesis evaluation and examination norms for postgraduate engineering.', pdf: '/examinations/mtech-regulations-r25.pdf' },
    { regulation: 'R25', badge: 'MBA', label: 'MBA Regulations (R25)', description: 'Dual specialisation, CGPA requirements, project evaluation and lateral exit norms for the MBA programme.', pdf: '/examinations/mba-regulations-r25.pdf' },
    { regulation: 'R22', badge: 'B.Tech', label: 'B.Tech Regulations (R22)', description: 'Credit structure, attendance policy, internal assessment breakdown and re-examination rules for the 2022 batch.', pdf: '/examinations/btech-regulations-r22.pdf' },
    { regulation: 'R22', badge: 'M.Tech', label: 'M.Tech Regulations (R22)', description: 'PG programme structure, seminar and dissertation guidelines under the R22 framework.', pdf: '/examinations/mtech-regulations-r22.pdf' },
    { regulation: 'R22', badge: 'MBA', label: 'MBA Regulations (R22)', description: 'Course work, specialisation electives, summer internship and project evaluation under R22.', pdf: '/examinations/mba-regulations-r22.pdf' },
    { regulation: 'MLR20', badge: 'B.Tech', label: 'B.Tech Regulations (MLR20)', description: 'Full credit framework, promotion criteria and supplementary examination rules for the 2020 batch.', pdf: '/examinations/btech-regulations-mlr20.pdf' },
    { regulation: 'MLR20', badge: 'M.Tech', label: 'M.Tech Regulations (MLR20)', description: 'PG course structure, minimum attendance, dissertation and viva-voce norms under MLR20.', pdf: '/examinations/mtech-regulations-mlr20.pdf' },
    { regulation: 'MLR20', badge: 'MBA', label: 'MBA Regulations (MLR20)', description: 'MBA course credit plan, internal marks distribution and project guidelines under MLR20.', pdf: '/examinations/mba-regulations-mlr20.pdf' },
    { regulation: 'MLR18', badge: 'B.Tech', label: 'B.Tech Regulations (MLR18)', description: 'Original autonomous B.Tech regulation — credit distribution, grading scale and examination norms for the 2018 batch.', pdf: '/examinations/btech-regulations-mlr18.pdf' },
    { regulation: 'MLR18', badge: 'M.Tech', label: 'M.Tech Regulations (MLR18)', description: 'PG programme rules and thesis guidelines as defined under the MLR18 framework.', pdf: '/examinations/mtech-regulations-mlr18.pdf' },
  ],
  viewLabel: 'View',
  downloadLabel: 'Download',
  noteIntro: 'For the institutional examination policy covering conduct, malpractice, re-evaluation and grievance procedures, download the',
  policyPdf: '/examinations/exam-policy.pdf',
  noteMiddle: '. For any regulation-related queries, visit',
  supportLink: '/examinations/support',
};

export const SYLLABUS = {
  sideLabel: 'Syllabus',
  departments: [
    { code: 'cse', shortName: 'CSE', name: 'Computer Science & Engineering' },
    { code: 'aiml', shortName: 'AI & ML', name: 'AI & Machine Learning' },
    { code: 'ece', shortName: 'ECE', name: 'Electronics & Communication Engineering' },
    { code: 'eee', shortName: 'EEE', name: 'Electrical & Electronics Engineering' },
    { code: 'mechanical', shortName: 'MECH', name: 'Mechanical Engineering' },
    { code: 'aeronautical', shortName: 'AERO', name: 'Aeronautical Engineering' },
    { code: 'cse-ds', shortName: 'CSE-DS', name: 'CSE (Data Science)' },
    { code: 'mba', shortName: 'MBA', name: 'Master of Business Administration' },
  ],
  soonLabel: 'soon',
  regulations: [
    { code: 'r25', label: 'R25' },
    { code: 'r22', label: 'R22' },
    { code: 'mlr20', label: 'MLR20' },
    { code: 'mlr18', label: 'MLR18' },
  ],
  semesters: [
    { number: 1, label: 'I-I  (Sem 1)' },
    { number: 2, label: 'I-II  (Sem 2)' },
    { number: 3, label: 'II-I  (Sem 3)' },
    { number: 4, label: 'II-II  (Sem 4)' },
    { number: 5, label: 'III-I  (Sem 5)' },
    { number: 6, label: 'III-II  (Sem 6)' },
    { number: 7, label: 'IV-I  (Sem 7)' },
    { number: 8, label: 'IV-II  (Sem 8)' },
  ],
  fullSyllabusText: 'Complete programme syllabus',
  fullSyllabuses: [
    { department: 'mba', heading: 'MBA · R25', title: 'MBA R25 Syllabus', details: '2025 regulation · Word document', file: '/syllabus/mba-r25-syllabus.docx' },
  ],
  downloadLabel: 'Download',
  subjectSingular: 'subject',
  subjectPlural: 'subjects',
  subjectsHint: '— click any to download the syllabus PDF',
  theoryLabel: 'Theory',
  labLabel: 'Lab',
  portalLink: 'https://exams.mlrinstitutions.ac.in/',
};
