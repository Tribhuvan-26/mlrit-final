import { SUPPORT_CONTACTS } from '../support-contacts';

export const COUNSELLING = {
  steps: [
    { title: '1. Online Registration', body: 'Register through the Admissions section of the MLRIT website. Fill in personal details, academic history and upload a recent photograph. Keep your EAMCET/ICET/PGECET hall ticket and score card ready.' },
    { title: '2. Web Counselling Participation', body: 'Participate in AP EAMCET / TS EAMCET web counselling conducted by the respective state counselling authority. Exercise your college and branch preferences in order of priority. MLRIT institution code will be communicated via official channels.' },
    { title: '3. Allotment & Reporting', body: 'Download your provisional allotment order from the web counselling portal. Report to the MLRIT admissions office within the stipulated time along with all original documents for verification.' },
    { title: '4. Document Verification', body: 'Submit originals of SSC / Intermediate mark sheets, transfer certificate, migration certificate, caste certificate (if applicable), income certificate (for fee reimbursement), Aadhaar card and 4 passport-size photographs.' },
    { title: '5. Fee Payment & Confirmation', body: 'Pay the semester fee online via the student portal or at the accounts counter. Collect your student ID card, library card and admission confirmation letter. Your journey at MLRIT begins here.' },
  ],
  schedules: [
    {
      title: 'AP / TS EAMCET Counselling',
      rounds: [
        { round: 'Round 1', dates: 'July 10–18, 2025 (Tentative)' },
        { round: 'Round 2', dates: 'August 1–8, 2025 (Tentative)' },
        { round: 'Spot Round', dates: 'August 20–22, 2025 (Tentative)' },
      ],
      note: '',
    },
    {
      title: 'AP / TS ICET Counselling (MBA)',
      rounds: [
        { round: 'Phase 1', dates: 'August 5–12, 2025 (Tentative)' },
        { round: 'Phase 2', dates: 'August 20–25, 2025 (Tentative)' },
      ],
      note: '',
    },
    {
      title: 'PGECET Counselling (M.Tech)',
      rounds: [
        { round: 'Round 1', dates: 'August 8–14, 2025 (Tentative)' },
        { round: 'Round 2', dates: 'August 22–26, 2025 (Tentative)' },
      ],
      note: '',
    },
  ],
  documents: [
    {
      title: 'Academic Documents',
      items: [
        'SSC (Class X) Original Mark Sheet & Certificate',
        'Intermediate (Class XII) Original Mark Sheet & Certificate',
        'EAMCET / ICET / PGECET Hall Ticket & Score Card',
        'Provisional Allotment Order from Counselling Authority',
        'Transfer Certificate (TC) from previous institution',
        'Migration Certificate (if applicable)',
      ],
    },
    {
      title: 'Identity & Eligibility Documents',
      items: [
        'Aadhaar Card (original + 2 photocopies)',
        'Caste Certificate (for SC/ST/OBC/EWS — issued by competent authority)',
        'Income Certificate (for fee reimbursement eligibility)',
        'PH Certificate (if applicable)',
        'NRI / NRI-sponsored declaration (if applicable)',
        '4 recent passport-size photographs',
      ],
    },
  ],
  cutoffText: 'Official TS EAMCET closing ranks for MLRIT — Convener quota seats (AY 2024–25).',
  cutoffCardTitle: 'TS EAMCET Cutoff Ranks 2024–25',
  cutoffCardText: 'Official MLRIT branch-wise closing ranks — all categories (OC / BC / SC / ST)',
  cutoffButton: 'Download PDF',
  cutoffPdf: '/admissions/cutoff-2024-25.pdf',
  cutoffDownloadName: 'MLRIT-Cutoff-2024-25.pdf',
  instructions: [
    'Report to the admissions office on the allotted date; late reporting may result in cancellation of the seat.',
    'Carry one set of photocopies of all documents. Originals will be returned after verification.',
    'Fee payment must be completed on the same day as document verification to confirm your seat.',
    'Ragging is strictly prohibited on campus. A signed anti-ragging undertaking is mandatory at the time of admission.',
  ],
  bCategoryTitle: 'B-Category (Management Quota) Seats',
  bCategoryEligibility: [
    'B.Tech: 50% in Intermediate (10+2) with Maths, Physics & Chemistry as optionals.',
    'MBA: 50% in any Degree (10+2+3) or equivalent from a recognised University.',
    'M.Tech: 50% in B.E./B.Tech/AMIE or equivalent from a recognised University.',
    'NRI/Foreign nationals may apply under NRI quota — contact admissions office.',
  ],
  bCategorySteps: [
    'Download the B-Category Admission Form from the link below.',
    'Fill in all details and submit in person at the admissions office.',
    'Bring originals of all academic certificates and a DD for the application fee.',
    'Seats are filled on a first-come, merit basis — apply early.',
  ],
  bCategoryForm: '/admissions/admission-form-2024-25.pdf',
  phoneNumbers: ['+91 96522 26061', '+91 98666 52122'],
};

export const POLICIES = {
  criteriaTitle: 'Admission Criteria',
  criteriaText: 'Admissions to all undergraduate (B.Tech) programmes are governed by the EAMCET rank secured by the candidate in the respective state (AP/TS) engineering entrance examination. Admissions to M.Tech programmes are based on PGECET or GATE scores. MBA admissions are based on AP/TS ICET rank.',
  criteriaPoints: [
    'B.Tech: 10+2 with Physics, Mathematics and Chemistry; minimum 45% aggregate (40% for SC/ST).',
    'M.Tech: B.Tech/B.E. in relevant discipline with minimum 50% aggregate; GATE/PGECET qualified.',
    "MBA: Any bachelor's degree with minimum 50% aggregate; ICET qualified.",
    'Lateral Entry (B.Tech 2nd year): Diploma holders in relevant engineering discipline with 60% aggregate.',
  ],
  reservationTitle: 'Reservation Policy',
  reservationText: 'Seat reservation follows the norms prescribed by the Government of Andhra Pradesh and Telangana respectively, as applicable to private unaided minority/non-minority institutions. Convener quota seats are filled through state counselling; management quota seats are filled by the institution as per AICTE/UGC guidelines.',
  reservationRows: [
    { category: 'Open / Unreserved (OC)', convener: '33%', management: '—' },
    { category: 'Backward Classes (BC-A to E)', convener: '29%', management: '—' },
    { category: 'Scheduled Castes (SC)', convener: '15%', management: '—' },
    { category: 'Scheduled Tribes (ST)', convener: '6%', management: '—' },
    { category: 'EWS (Economically Weaker Section)', convener: '10%', management: '—' },
    { category: 'NRI / NRI-Sponsored', convener: '—', management: 'Up to 5%' },
    { category: 'PH / Differently Abled', convener: '3% horizontal', management: '—' },
  ],
  conductTitle: 'Code of Conduct',
  conductPoints: [
    'Maintain academic integrity — plagiarism and malpractice are strictly prohibited.',
    'Respect the dignity of all students, faculty and staff irrespective of gender, caste or religion.',
    'Adhere to the prescribed dress code during academic hours.',
    'Use of mobile phones in classrooms and laboratories is not permitted.',
    'Damaging or defacing institutional property is a punishable offence.',
    'Students must maintain minimum 75% attendance to be eligible for examinations.',
  ],
  raggingTitle: 'Anti-Ragging Policy',
  raggingText: 'MLRIT has a ZERO TOLERANCE policy towards ragging. Ragging in any form — physical, verbal, psychological or online — is a criminal offence under the UGC Regulations on Curbing the Menace of Ragging (2009).',
  raggingPoints: [
    'All students must sign an anti-ragging undertaking at the time of admission.',
    'Parents/guardians must submit a separate anti-ragging declaration.',
    'A 24×7 anti-ragging helpline and committee is operational throughout the academic year.',
    'Complaints may be reported to the National Anti-Ragging Helpline: 1800-180-5522.',
    'Proven cases of ragging will result in immediate suspension/expulsion and criminal prosecution.',
  ],
  ugcHelplineNumber: '1800-180-5522 (Toll Free, 24×7)',
  mlritHelplineNumber: '+91 40 2398 8101',
  grievanceTitle: 'Grievance Redressal',
  grievanceLevels: [
    { title: 'Level 1 — Faculty Mentor', detail: 'Students first report issues to their assigned faculty mentor. Resolution expected within 3 working days.' },
    { title: 'Level 2 — HOD / Advisor', detail: 'Unresolved grievances escalated to the Head of Department. Resolution within 7 working days.' },
    { title: 'Level 3 — Dean of Academics', detail: "Academic and administrative grievances escalated to the Dean's office." },
    { title: 'Level 4 — Grievance Cell', detail: 'Formal written complaints to the institutional grievance cell, constituted as per UGC norms. Appeals to management thereafter.' },
  ],
};

export const SCHOLARSHIPS = {
  sideMenuLabel: 'Scholarships',
  eligibilityHeading: 'Eligibility',
  benefitHeading: 'Benefit',
  howToApplyHeading: 'How to Apply',
  scholarships: [
    {
      badge: 'Sports',
      title: 'Sports Scholarship',
      amount: 'Up to full tuition fee',
      eligibility: 'Students who have represented at state, national or international level in any recognised sport. Valid participation/achievement certificate from a recognised sports authority required.',
      benefit: 'Partial to full tuition fee waiver based on level of achievement — state, national or international representation.',
      howToApply: 'Submit achievement certificates, recommendation from sports authority and scholarship application form to the Dean of Student Affairs at the time of admission.',
    },
    {
      badge: 'Industry / External',
      title: 'Industry & External Scholarships',
      amount: 'As per scheme',
      eligibility: 'MLRIT has an active MoU with Cybage Khushboo Charitable Trust offering 15 scholarships per year to B.Tech students. Family income below ₹4 lakh per annum. 60%+ in Class 10, Intermediate or Diploma.',
      benefit: 'Full or partial fee support as defined by the industry partner or charitable trust. Renewable annually based on academic performance.',
      howToApply: 'Apply through the respective trust/partner portal (e.g. cybagekhushboo.org). Submit mark sheets, income certificate, caste certificate and bank details.',
    },
    {
      badge: 'SC / ST / EWS',
      title: 'SC / ST / EWS Fee Reimbursement',
      amount: 'Full tuition fee (state scheme)',
      eligibility: 'Students belonging to Scheduled Caste, Scheduled Tribe or Economically Weaker Section categories. Valid caste/EWS certificate from competent authority. Family income as per state government norms.',
      benefit: 'Full tuition fee reimbursement under AP/TS state government ePass scheme. Applicable for Convener quota seats.',
      howToApply: 'Apply through AP ePass / TS ePass portal after admission. Submit caste/EWS certificate, income certificate and bank account details.',
    },
  ],
  epassPortalLink: 'https://telanganaepass.cgg.gov.in',
};

export const SUPPORT = {
  resultWord: 'result for',
  resultsWord: 'results for',
  noResultsText: 'No results found for',
  noResultsHint: 'Try a different keyword or contact us below.',
  faqs: [
    { question: 'What is the last date to apply for admissions AY 2025–26?', answer: 'MLRIT admissions are linked to the AP/TS EAMCET, ICET and PGECET state counselling schedules. Typically, the convener quota counselling runs from July to September. Management quota admissions continue until seats are filled. Visit the Admissions section of this site for the latest dates.', searchWords: ['dates', 'apply', 'deadline'] },
    { question: 'What is the minimum EAMCET rank required for CSE at MLRIT?', answer: "Cutoff ranks vary each year based on the number of applicants and seat availability. Historically, CSE and AIML have the highest demand. We recommend checking the previous year's closing ranks on the official EAMCET counselling website and contacting our admissions office for updated guidance.", searchWords: ['eamcet', 'rank', 'cutoff', 'cse'] },
    { question: 'Does MLRIT offer hostel / residential facilities?', answer: 'Yes. Separate hostel facilities are available for male and female students within or near the campus. Hostel fee ranges from ₹55,000 to ₹75,000 per year depending on the room type. Contact the hostel warden office at warden@mlrit.ac.in for availability.', searchWords: ['hostel', 'accommodation', 'residential'] },
    { question: 'Can I apply for lateral entry (direct second year)?', answer: 'Yes. Diploma holders in the relevant engineering branch with a minimum 60% aggregate are eligible for lateral entry admission to the second year of B.Tech. Admissions are through the AP/TS ECET (Engineering Common Entrance Test) state counselling.', searchWords: ['lateral entry', 'diploma', 'ecet', 'second year'] },
    { question: 'What documents are needed at the time of admission?', answer: 'You will need: SSC and Intermediate original mark sheets, EAMCET/ICET/PGECET hall ticket and score card, provisional allotment letter, transfer certificate, Aadhaar card, caste/income certificate (if applicable) and 4 passport-size photographs. Carry one set of photocopies.', searchWords: ['documents', 'certificates', 'verification'] },
    { question: 'What is the total annual fee for B.Tech?', answer: 'The annual tuition fee for B.Tech programmes is ₹1,60,000 for AY 2025–26 (convener quota). Additional charges include admission fee (one-time ₹5,000), library, sports and exam fees totalling approximately ₹15,000 per year. Refer to the full fee structure page for details.', searchWords: ['fee', 'tuition', 'btech', 'cost'] },
    { question: 'Are there scholarships available for meritorious students?', answer: 'Yes. MLRIT offers Merit Scholarships (top 10% EAMCET rank), Sports Scholarships and SC/ST fee reimbursement under the AP ePass / TS ePass scheme. Management quota merit awards are also available. Visit the Scholarships page for full details.', searchWords: ['scholarship', 'merit', 'fee waiver', 'financial aid'] },
    { question: 'How do I check my application status?', answer: 'You can check your application and admission status by logging into the MLRIT student portal at portal.mlrit.ac.in using your application number. For any issues, contact the admissions office directly.', searchWords: ['application status', 'portal', 'check'] },
    { question: 'Does MLRIT accept students from states other than AP/TS?', answer: 'Yes. Students from other states can seek admission through the management quota. They must meet the standard eligibility criteria (10+2 with PCM, minimum 45% aggregate for B.Tech) and should contact the admissions office directly for the management quota application process.', searchWords: ['other state', 'management quota', 'eligibility', 'out of state'] },
    { question: 'What is the placement track record of MLRIT?', answer: 'The 2025–26 batch received 621 placement offers from 200+ companies. The highest package was ₹51 LPA. Key recruiters include TCS, Infosys, Wipro, Cognizant, Amazon, Microsoft, Deloitte and many more. The placement cell offers training, mock interviews and internship facilitation.', searchWords: ['placement', 'jobs', 'salary', 'companies', 'package'] },
  ],
  serialNumberHeading: 'S.No',
  noEmailText: 'Not provided',
  noEmailTextMobile: 'Email — Not provided',
  contacts: SUPPORT_CONTACTS.map(({ name, role, phone, email }) => ({ name, designation: role, phone, email: email ?? '' })),
  reachUsText: "Get in touch or find us on campus — we're always here to help.",
  enquiryPhones: [
    { label: '+91 96522 26061', link: 'tel:+919652226061' },
    { label: '1800 572 4363 (Toll Free)', link: 'tel:18005724363' },
  ],
  eapcetCodeValue: 'MLID',
  helpCards: [
    { label: 'Admissions Helpdesk', value: '+91 96522 26061', sub: 'Mon–Sat, 9 AM – 5 PM', link: 'tel:+919652226061' },
    { label: 'Email', value: 'admissions@mlrinstitutions.ac.in', sub: 'Response within 1 business day', link: 'mailto:admissions@mlrinstitutions.ac.in' },
    { label: 'Toll Free', value: '1800 572 4363', sub: 'Free from any network', link: 'tel:18005724363' },
  ],
};
