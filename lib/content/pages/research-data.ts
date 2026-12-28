import { RESEARCH_NAV } from '../../research';

export const RESEARCH_TABS = {
  tabs: [
    { label: 'Overview', href: '/research' },
    { label: 'About R&D Cell', href: '/research/about-rdc' },
    { label: 'Research Areas', href: '/research/areas' },
    { label: 'Committees', href: '/research/committees' },
    { label: 'Sponsored Projects', href: '/research/sponsored-projects' },
    { label: 'Research Centres', href: '/research/centers' },
    { label: 'Facilities', href: '/research/facilities' },
    { label: 'Policies', href: '/research/policies' },
    { label: 'Publications', href: '/research/publications' },
    { label: 'Downloads', href: '/research/downloads' },
    { label: 'Contact Us', href: '/research/support' },
  ],
};

export const ABOUT_RDC = {
  eyebrow: '01 · About the R&D Cell',
  titleLead: 'An independent cell, nurturing research',
  titleAccent: 'across the institute.',
  paragraphs: [
    'MLR Institute of Technology has established an independent R&D Cell to promote and monitor the research programmes of the college. The cell is steered by an advisory board comprising senior faculty from various organisations and conducts periodic research review meetings to examine the quality of research output.',
    'The cell coordinates sponsored projects, doctoral programmes, faculty publications, IP protection, consultancy and entrepreneurship — drawing together the work happening inside our three departmental research centres, the IPFC, and the wider faculty.',
  ],
  quote: 'We focus on need-based technology — research that solves a real problem, for industry, society, or students.',
  quoteBy: 'MLRIT R&D Cell',
  stats: [
    { value: '3', label: 'JNTUH Research Centres' },
    { value: '25+', label: 'Doctoral Faculty' },
    { value: '60+', label: 'Patents Filed' },
    { value: '2016 – 2025', label: 'Peer-reviewed Publications' },
  ],
};

export const RESEARCH_AREAS = {
  eyebrow: '02 · Research Areas & Thrust Areas',
  titleLead: 'Where MLRIT research',
  titleAccent: 'is focused.',
  intro:
    'Research at MLRIT spans six departments — each with defined thrust areas aligned to industry need, national priority programmes, and doctoral supervisor expertise.',
  departments: [
    {
      name: 'Computer Science & Engineering',
      areas: ['Machine Learning & AI', 'Data Engineering', 'Cyber Security', 'Cloud Computing', 'Software Engineering', 'NLP & Indic Languages'],
    },
    {
      name: 'Electronics & Communication',
      areas: ['VLSI & Low-Power Design', 'Embedded Systems', 'IoT & Edge AI', 'Image Processing', 'Wireless Communications', 'Signal Processing'],
    },
    {
      name: 'Mechanical Engineering',
      areas: ['Composite Materials', 'Manufacturing & CAD/CAM', 'Thermal & Fluid Engineering', 'Robotics & Mechatronics', 'Additive Manufacturing', 'Renewable Energy'],
    },
    {
      name: 'Electrical & Electronics',
      areas: ['Power Electronics', 'Renewable Energy Integration', 'Smart Grids', 'Power Systems'],
    },
    {
      name: 'Management Studies',
      areas: ['Marketing Analytics', 'Consumer Behaviour', 'HR Analytics', 'Operations Research'],
    },
    {
      name: 'Humanities & Sciences',
      areas: ['Applied Mathematics', 'Optimisation', 'Statistics', 'Communication Studies'],
    },
  ],
};

export const RESEARCH_COMMITTEES = {
  eyebrow: '03 · Committees',
  titleLead: 'Research is guided by',
  titleAccent: 'two committees.',
  intro:
    'The Research Advisory Committee and the Research Ethics Committee together set the direction, review quality, and uphold standards for all research activity at MLRIT.',
  committees: [
    {
      code: 'RAC',
      name: 'Research Advisory Committee',
      description:
        'Comprising the Principal, Dean Research, R&D Coordinator, Heads of Departments, and senior faculty. The RAC reviews ongoing research activity, approves new project proposals and consultancy engagements, mentors junior faculty on their first grants, and conducts quarterly reviews of sponsored projects and doctoral progress.',
      duties: [
        'Quarterly review of sponsored projects & doctoral progress',
        'Sanctioning new proposals & consultancy engagements',
        'Guidance to junior faculty pursuing funded grants',
        'Periodic review of R&D, IP and Consultancy policies',
      ],
    },
    {
      code: 'REC',
      name: 'Research Ethics Committee',
      description:
        'The REC ensures that all research conducted at MLRIT — including sponsored projects, student theses, and faculty research — adheres to established ethical standards. The committee reviews research proposals involving human participants, data privacy, or sensitive materials, and issues ethical clearance certificates.',
      duties: [
        'Ethical review of research proposals',
        'Clearance for studies involving human participants',
        'Data privacy and research integrity oversight',
        'Annual ethics audit of ongoing projects',
      ],
    },
  ],
};

export const RESEARCH_FACILITIES = {
  eyebrow: '06 · Research Facilities',
  titleLead: 'Labs and resources that',
  titleAccent: 'support the work.',
  intro:
    "MLRIT's three research centres operate purpose-built laboratories backed by industry-grade tooling. Faculty and scholars get day-to-day access to the resources they need.",
  labs: [
    { name: 'AI / ML Lab', description: 'Workstations with NVIDIA GPUs, JupyterHub, Spark cluster, and curated research datasets.' },
    { name: 'VLSI & FPGA Lab', description: 'Cadence, Synopsys, Mentor and Xilinx Vivado licences; Spartan, Artix, Zynq and Cyclone boards.' },
    { name: 'IoT & Embedded Lab', description: 'ESP32, STM32, Raspberry Pi, Arduino, Jetson Nano; LoRa, Zigbee and BLE bench setups.' },
    { name: 'Materials & Manufacturing', description: 'CNC machines, 3D printers, composite layup equipment, and mechanical testing systems.' },
    { name: 'Cloud Research Access', description: 'AWS, GCP, Azure and Snowflake credits for student and faculty research workloads.' },
    { name: 'Digital Library', description: 'IEEE, Springer, Elsevier and ACM subscriptions — over 10 million research articles.' },
  ],
};

/** The parts of /research that no other page shows. */
export const RESEARCH_OVERVIEW = {
  projectsEyebrow: '04 · Sponsored Research Projects',
  projectsTitle: 'Externally funded research,',
  projectsAccent: 'at scale.',
  projectsIntro:
    'MLRIT faculty lead funded projects from national agencies and industry partners — from initial proposal through completion and outcome reporting.',
  projectsStats: [
    { value: '25+', label: 'Active Projects' },
    { value: '₹3 Cr+', label: 'Total Funding' },
    { value: '8', label: 'Funding Agencies' },
    { value: '40+', label: 'Faculty PIs' },
  ],
  partnersHeading: 'Funding Partners',
  partners: [
    { name: 'DST – SERB', description: 'Science and Engineering Research Board — fundamental and applied research.' },
    { name: 'AICTE', description: 'RPS, MODROBS and AQIS schemes for academic and infrastructure projects.' },
    { name: 'DRDO', description: 'Defence R&D on materials, embedded systems and signal processing.' },
    { name: 'DBT', description: 'Department of Biotechnology grants for healthcare and bio-engineering.' },
    { name: 'MSME / IPFC', description: 'Ministry of MSME schemes including IPFC operational support.' },
    { name: 'Industry', description: 'Sponsored R&D from semiconductor, IT, manufacturing and pharma partners.' },
  ],
  projectsButton: 'View All Projects →',
  projectsLink: '/research/sponsored-projects',

  centresEyebrow: '05 · Research Centres',
  centresTitle: 'Three JNTUH-recognised centres carry',
  centresAccent: 'the day-to-day work.',
  centresIntro:
    "Each centre hosts doctoral scholars, runs sponsored projects, and produces the bulk of the institute's peer-reviewed publications and patents.",
  centres: [
    {
      code: 'CSE',
      name: 'Computer Science and Engineering Research Centre',
      description:
        'Doctoral research and sponsored projects in machine learning, data engineering, software engineering, cyber security and cloud computing. Scholars work in the AI/ML lab alongside high-performance compute facilities.',
      areas: ['Machine Learning', 'Data Engineering', 'Cyber Security', 'Cloud Computing', 'Software Engineering'],
    },
    {
      code: 'ECE',
      name: 'Electronics and Communication Research Centre',
      description:
        'VLSI design, embedded and IoT systems, wireless communications and signal processing. Industry-grade EDA tooling — Cadence, Synopsys, Xilinx — supports doctoral and teaching work.',
      areas: ['VLSI Design', 'Embedded Systems', 'IoT', 'Image Processing', 'Wireless Comms'],
    },
    {
      code: 'MECH',
      name: 'Mechanical Engineering Research Centre',
      description:
        'Composite materials, thermal and fluid engineering, manufacturing, robotics and renewable energy. CNC, 3D-printing and materials-testing labs support experimental and computational work.',
      areas: ['Composite Materials', 'Manufacturing', 'Thermal & Fluids', 'Robotics', 'Renewable Energy'],
    },
  ],
  centresButton: 'View Research Centres in detail →',
  centresLink: '/research/centers',

  policiesEyebrow: '07 · Research Policies',
  policiesTitle: 'Four approved policies',
  policiesAccent: 'govern all research.',
  policiesIntro:
    'All research activity at MLRIT is governed by four formal policies, reviewed periodically by the R&D Committee.',
  policies: [
    { name: 'IP Policy', description: 'Ownership, inventor share, institute share, and procedures for patent filing, licensing and commercialisation.' },
    { name: 'R&D Policy', description: "The institute's commitment to research, structure of the R&D Cell, and incentives for faculty researchers." },
    { name: 'Consultancy Policy', description: 'How faculty undertake consultancy — revenue sharing, NDAs, and use of institute facilities.' },
    { name: 'Innovation & Entrepreneurship Policy', description: 'Framework for student and faculty ventures — incubation, equity, leave provisions, incentives.' },
  ],
  policiesButton: 'View Policies & Forms in full →',
  policiesLink: '/research/policies',

  publicationsEyebrow: '08 · Publications',
  publicationsTitle: 'Peer-reviewed research output',
  publicationsAccent: 'since 2016.',
  publicationsIntro:
    'MLRIT faculty and scholars publish in SCI, Scopus, UGC-CARE and ABDC-indexed journals and conferences. Year-wise consolidated lists are maintained by the R&D Cell.',
  publicationYears: [
    { year: '2025', count: '120+' },
    { year: '2024', count: '110+' },
    { year: '2023', count: '95+' },
    { year: '2022', count: '85+' },
    { year: '2021', count: '80+' },
    { year: '2020', count: '70+' },
  ],
  publicationsButton: 'View All Publications →',
  publicationsLink: '/research/publications',
  patentsButton: 'View Patents →',
  patentsLink: '/research/patents',

  contactEyebrow: '10 · Contact Us',
  contactTitle: 'Reach the',
  contactAccent: 'Dean Research.',
  contactIntro:
    'For sponsored projects, research scholars, publications, patents, consultancy, or any research-related enquiry — write or call directly.',
  contactRole: 'Dean — Research & Development',
  contactName: 'Dr. T. Arun Kumar',
  contactInstitute: 'MLR Institute of Technology',
  phoneLabel: 'Phone',
  phone: '+91 94914 65303',
  emailLabel: 'Email',
  email: 'deanresearch@mlrit.ac.in',
  officeLabel: 'Office',
  officeAddress: ['MLR Institute of Technology', 'Survey No. 444, Dundigal', 'Medchal Malkajgiri, Telangana – 500 043'],
  contactButton: 'Write to the Dean Research',
};

export const DOWNLOAD_LABELS = { downloadLabel: 'Download PDF ↓', requestLabel: 'Request →' };

export const RESEARCH_SUPPORT = {
  contacts: [
    {
      name: 'Dr. T. Arun Kumar',
      role: 'Dean — Research & Development',
      phone: '9491465303',
      email: 'deanresearch@mlrit.ac.in',
      purpose: 'Sponsored projects, research scholars, JNTUH research centre, R&D strategy, publications and patents.',
    },
    {
      name: 'IPFC Cell',
      role: 'Intellectual Property Facilitation Centre',
      phone: '',
      email: 'ipfc@mlrinstitutions.ac.in',
      purpose: 'Patent filing, IP disclosures, copyright and technology transfer.',
    },
    {
      name: 'R&D Cell',
      role: 'General Research Enquiries',
      phone: '',
      email: 'deanresearch@mlrit.ac.in',
      purpose: 'Consultancy, publications, scholar registrations and project tracking.',
    },
  ],
  officeEmail: 'research@mlrinstitutions.ac.in',
  navLabel: 'Support',
};

export const RESEARCH_BROWSE = {
  browseLead: 'Browse other',
  browseLinks: RESEARCH_NAV.map((n) => ({ label: n.label, href: n.slug ? `/research/${n.slug}` : '/research' })),
};
