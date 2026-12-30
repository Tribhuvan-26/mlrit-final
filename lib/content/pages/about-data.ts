export const ABOUT_OVERVIEW = {
  stats: [
    { value: '20+', label: 'Years of excellence' },
    { value: '11,000+', label: 'Students enrolled' },
    { value: '7,000+', label: 'Alumni worldwide' },
    { value: '621', label: 'Placements in 2025–26' },
  ],
  foundedLead: 'MLR Institute of Technology was founded in 2005 by',
  foundedMiddle: 'and his family under the',
  growthLead:
    "Starting with a handful of branches on a 38-acre campus at Dundigal, the institution has grown steadily into one of the region's most trusted engineering colleges. Two decades on, MLRIT holds",
  growthMiddle: 'from the UGC,',
  alumniLead:
    'Over 7,000 alumni now work across India and the world — in software, aerospace, finance, research and public service — each carrying forward the founding promise of',
  legacyLink: '/about/legacy',
  timelineLink: '/about/timeline',
  pillarsHeading: 'Six pillars of',
  pillars: [
    {
      title: 'Founded 2005',
      body: 'Established by Sri Marri Laxman Reddy Garu through the KMR Educational Society to bring world-class engineering education to Telangana.',
    },
    {
      title: 'Autonomous · UGC',
      body: 'Granted autonomous status by the UGC — MLRIT designs its own curriculum, examinations, and assessment systems.',
    },
    {
      title: 'Affiliated · JNTUH',
      body: "Affiliated to Jawaharlal Nehru Technological University, Hyderabad. Degrees awarded by JNTUH under MLRIT's autonomous regulations.",
    },
    {
      title: 'Approved · AICTE',
      body: 'All B.Tech, M.Tech and MBA programmes are approved by the All India Council for Technical Education.',
    },
    {
      title: 'Accredited · NAAC, NBA',
      body: 'NAAC institutional accreditation and NBA programme-level accreditation across CSE, ECE, EEE, MECH and IT.',
    },
    {
      title: 'Ranked · NIRF',
      body: 'Featured in the National Institutional Ranking Framework engineering category — three consecutive years.',
    },
  ],
};

export const VISION_MISSION = {
  missionPoints: [
    'Provide student-centric education and training on cutting-edge technologies to make the students globally competitive and socially responsible citizens.',
    'Create an environment to strengthen the research, innovation and entrepreneurship to solve societal problems.',
    'Deliver an outcome-based curriculum aligned with industry and research demands.',
    'Build a placement engine that prepares every student for global careers.',
  ],
  valueNames: ['Integrity', 'Inclusivity', 'Empathy', 'Excellence', 'Innovation', 'Learning for Life'],
};

export const RANKINGS_TEXT = { awardsHeading: 'Awards &' };

export const TIMELINE_TEXT = {
  eyebrow: 'Milestones',
  titleLead: 'Two decades,',
  titleAccent: 'in eight moments.',
  scrollHint: 'Scroll',
};

export const INTERNAL_GOVERNANCE = {
  headingLead: 'Director &',
  leaders: [
    {
      tag: 'Principal',
      name: 'Dr. S.V.S. Prasad',
      role: 'Principal, MLR Institute of Technology',
      image: '/faculty-new/ece/ece-s-v-s-prasad.jpg',
      message:
        'Excellence is not an act but a habit — and at MLRIT, we cultivate that habit every single day. Through rigorous academics, industry exposure, and a culture of discipline and ambition, we prepare our students to excel in competitive environments and lead with integrity wherever their careers take them.',
      accent: '#e85d04',
      video: '',
    },
    {
      tag: 'Director',
      name: 'Dr. V. Radhika Devi',
      role: 'Director, MLR Institute of Technology',
      image: '/images/governance/director-v-radhika-devi-hq.jpg',
      message:
        'At MLRIT, we are committed to nurturing not just engineers but complete human beings — individuals who are technically sound, ethically grounded, and socially responsible. Our focus on continuous learning, research, and innovation ensures that every student leaves our campus ready to make a meaningful contribution to the world.',
      accent: '#01741f',
      video: '',
    },
  ],
  playLabel: 'Play Message',
};

const DEANS = 'Deans';
const ASSOCIATE_DEANS = 'Associate Deans';
const EXECUTIVE = 'Executive Heads of Department';
const INCHARGE = 'In-charge Heads of Department';

/**
 * Deans and Associate Deans: Circulars MLRIT/PRN-OFFICE/GEN/CY26/266 (25-11-2026)
 * and …/CY2/285 (18-12-2026). Heads of Department: Circular …/CY2/283
 * (18-12-2026); MBA is not in it and is kept as previously published. Names and
 * designations follow the circulars, not the faculty profiles, which can lag.
 */
export const COMPOSITION = {
  headerEyebrow: 'About MLRIT',
  headerTitle: 'Our',
  headerItalic: 'Council of Deans and Heads.',
  headerIntro: 'The Deans, Associate Deans and Heads of Department who lead MLR Institute of Technology.',
  eyebrow: 'Administration',
  titleLead: 'Deans, Associate Deans',
  titleAccent: '& HoDs.',
  intro:
    "Deans and Associate Deans lead the institution's academic and administrative wings; Heads of Department lead each academic department.",
  people: [
    { group: DEANS, department: 'Academics', name: 'Dr. D. B. K. Kamesh', designation: 'Professor, Dept. of CSIT', photo: '/faculty-new/cse/cse-dbk-kamesh.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'IQAC', name: 'Dr. Vivek Anand', designation: 'Assoc. Prof., Dept. of AERO', photo: '/faculty-new/aeronautical/aeronautical-a-vivek-anand.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Teaching & Learning Centre', name: 'Dr. P. Subhashini', designation: 'Professor, Dept. of CSDS', photo: '/faculty-new/cse-ds/cse-ds-p-subhashini.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Information & Communications Technology', name: 'Dr. K. Sai Prasad', designation: 'Assoc. Prof., Dept. of AIML', photo: '/faculty-new/aiml/aiml-kashi-sai-prasad.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Admissions', name: 'Dr. Ch. Achi Reddy', designation: 'Professor, Dept. of H&S', photo: '/faculty-new/hs/hs-ch-achi-reddy.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Research & Development', name: 'Dr. T. Arun Kumar', designation: 'Professor, Dept. of H&S', photo: '', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Innovation & Entrepreneurship', name: 'Dr. Ajmeera Kiran', designation: 'Assoc. Prof., Dept. of CSE', photo: '/faculty-new/cse/cse-ajmeera-kiran.jpg', borderless: false, facultySlug: '' },
    { group: DEANS, department: 'Human Resources', name: 'Dr. P. Pramod Kumar', designation: 'Assoc. Prof., Dept. of MECH', photo: '/faculty-new/mechanical/mechanical-p-pramod-kumar.jpg', borderless: true, facultySlug: '' },

    { group: ASSOCIATE_DEANS, department: 'Teaching & Learning Centre', name: 'Mr. Arif Ahammed', designation: 'Asst. Prof., Dept. of S&H', photo: '/faculty-new/hs/hs-arif-ahammed.jpg', borderless: false, facultySlug: '' },
    { group: ASSOCIATE_DEANS, department: 'Information & Communications Technology', name: 'Dr. B. Murali Krishna', designation: 'Assoc. Prof., Dept. of CSE', photo: '/faculty-new/cse/cse-boligarla-muralikrishna.jpg', borderless: false, facultySlug: '' },
    { group: ASSOCIATE_DEANS, department: 'Admissions', name: 'Prof. C. Ashok Kumar', designation: 'Assoc. Prof., Dept. of EEE', photo: '/faculty-new/eee/eee-c-ashok-kumar.jpg', borderless: false, facultySlug: '' },
    { group: ASSOCIATE_DEANS, department: 'Research & Development', name: 'Dr. D. Jyothi', designation: 'Assoc. Prof., Dept. of CSE-DS', photo: '/faculty-new/cse-ds/cse-ds-d-jyothi.jpg', borderless: false, facultySlug: '' },
    { group: ASSOCIATE_DEANS, department: 'Innovation & Entrepreneurship', name: 'Dr. K. Pushpa Rani', designation: 'Assoc. Prof., Dept. of CSE', photo: '/faculty-new/cse/cse-dr-k-pushpa-rani.jpg', borderless: false, facultySlug: '' },
    { group: ASSOCIATE_DEANS, department: 'Human Resources', name: 'Dr. G. Aruna', designation: 'Assoc. Prof., Dept. of MBA', photo: '/faculty-new/mba/mba-dr-aruna-gudimetla.jpg', borderless: false, facultySlug: '' },

    { group: EXECUTIVE, department: 'Aeronautical', name: 'Mr. A. Sai Kumar', designation: 'Assistant Professor', photo: '', borderless: false, facultySlug: 'algam-sai-kumar-aeronautical' },
    { group: EXECUTIVE, department: 'Computer Science', name: 'Dr. N. Prameela', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'prameela-naga-cse' },
    { group: EXECUTIVE, department: 'Data Science', name: 'Dr. Sridhar Mourya', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'sridhar-mourya-cse-ds' },
    { group: EXECUTIVE, department: 'AI / ML', name: 'Dr. Sivakrishna', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'k-sivakrishna-aiml' },
    { group: EXECUTIVE, department: 'ECE', name: 'Dr. V. Thrimurthulu', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'dr-v-thrimurthulu-cse' },
    { group: EXECUTIVE, department: 'EEE', name: 'Dr. T. Bhargava Ramu', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'tirunagari-bhargava-ramu-eee' },
    { group: EXECUTIVE, department: 'Mechanical', name: 'Dr. N. Anuradha', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'n-anuradha-mechanical' },
    { group: EXECUTIVE, department: 'Freshman', name: 'Dr. M. Vijaya Bhaskar Reddy', designation: 'Professor', photo: '', borderless: false, facultySlug: 'mopur-vijaya-bhaskar-reddy-hs' },
    { group: EXECUTIVE, department: 'MBA', name: 'Dr. T. Shanmugapriya', designation: 'Head of Department', photo: '', borderless: false, facultySlug: 'dr-t-shanmugapriya-mba' },

    { group: INCHARGE, department: 'Aeronautical', name: 'Mr. B. Avinash', designation: 'Assistant Professor', photo: '', borderless: false, facultySlug: 'b-avinash-aeronautical' },
    { group: INCHARGE, department: 'Computer Science', name: 'Dr. G. Vasavi', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'g-vasavi-cse' },
    { group: INCHARGE, department: 'Data Science', name: 'Mrs. V. Divya', designation: 'Assistant Professor', photo: '', borderless: false, facultySlug: 'divya-vinjamuri-cse-ds' },
    { group: INCHARGE, department: 'AI / ML', name: 'Mr. V. S. Pavan Kumar', designation: 'Assistant Professor', photo: '', borderless: false, facultySlug: 'v-s-pavan-kumar-aiml' },
    { group: INCHARGE, department: 'ECE', name: 'Dr. T. Vijetha', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'vijetha-tummala-ece' },
    { group: INCHARGE, department: 'EEE', name: 'Mr. P. Jithendar', designation: 'Assistant Professor', photo: '', borderless: false, facultySlug: 'p-jithendar-eee' },
    { group: INCHARGE, department: 'Mechanical', name: 'Dr. G. Chandra Mohan Reddy', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'g-chandra-mohana-reddy-mechanical' },
    { group: INCHARGE, department: 'Freshman', name: 'Dr. P. Harika', designation: 'Associate Professor', photo: '', borderless: false, facultySlug: 'harika-patnala-hs' },
  ],
};

/** The scrolling M-L-R-I-T letters on /admissions/why-mlrit. */
export const MLRIT_STORY = {
  letters: [
    {
      letter: 'M',
      label: 'Merit.',
      desc: 'At MLRIT, merit is the foundation. From EAMCET ranks to research fellowships, every student earns their place through ability, hard work and a drive to prove themselves on a national stage.',
    },
    {
      letter: 'L',
      label: 'Learning.',
      desc: 'Autonomous curriculum, industry-integrated labs, NPTEL certifications and live project capstones — learning at MLRIT goes far beyond the classroom. Our students graduate with portfolios, not just degrees.',
    },
    {
      letter: 'R',
      label: 'Research.',
      desc: 'Three JNTUH-recognised research centres, an Intellectual Property Facilitation Centre, 1,200+ publications and 42+ patents — research at MLRIT is a living, breathing part of campus life.',
    },
    {
      letter: 'I',
      label: 'Innovation.',
      desc: 'Hackathons, drone labs, Boeing-partnered aerospace projects, Tata Technologies workshops — MLRIT graduates are engineers who build things, not just engineers who know things.',
    },
    {
      letter: 'T',
      label: 'Transformation.',
      desc: "From Dundigal to Bengaluru, Dubai or Frankfurt — MLRIT's placement engine, alumni network and career readiness programmes transform potential into reality, one engineer at a time.",
    },
  ],
};
