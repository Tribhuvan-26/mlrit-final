// Department data — one source for the dynamic /departments/[slug] route.

export type Department = {
  slug: string;
  code: string;
  name: string;
  short: string;
  degree: string;
  duration: string;
  level: 'ug' | 'pg';
  /** The level as shown on the page; `level` itself is what the code branches on. */
  levelLabel?: string;
  accent: 'green' | 'navy' | 'orange';
  tagline: string;
  hod: { name: string; title: string };
  reels?: DeptReel[];
};

export type DeptReel = {
  reelUrl: string;
  thumbnail: string;
  quote: string;
  name: string;
  role: string;
};

export const DEPARTMENTS: Department[] = [
  {
    slug: 'cse',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    short: 'Computer Science',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'green',
    tagline: 'Building the software systems that power the modern world.',
    hod: { name: 'Dr. Ajmeera Kiran', title: 'Professor & Head of Department, CSE' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DWdgy0xDGvL/',
        thumbnail: '/images/students/reel-cse.png',
        quote: '"The labs here pushed me to build things I never thought I could — real projects, real mentors, real outcomes."',
        name: 'CSE Student',
        role: 'B.Tech — Computer Science & Engineering',
      },
    ],
  },
  {
    slug: 'cse-ds',
    code: 'CSE-DS',
    name: 'Computer Science & Engineering (Data Science)',
    short: 'Data Science',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'orange',
    tagline: 'Turning data into decisions.',
    hod: { name: 'Dr. P. Subhashini', title: 'Professor & Head of Department' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DWdgy0xDGvL/',
        thumbnail: '/images/students/reel-aiml.png',
        quote: '"Data Science at MLRIT gave me the tools to turn raw numbers into real decisions — Python, Spark, real datasets from day one."',
        name: 'CSE-DS Student',
        role: 'B.Tech — Computer Science & Engineering (Data Science)',
      },
    ],
  },
  {
    slug: 'aiml',
    code: 'AIML',
    name: 'Artificial Intelligence and Machine Learning',
    short: 'AI / ML',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'green',
    tagline: 'Building systems that learn.',
    hod: { name: 'Dr. K Shiva Krishna', title: 'Head of Department, CSE (AI & ML)' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DWdgy0xDGvL/',
        thumbnail: '/images/students/reel-aiml.png',
        quote: '"Training neural networks in the GPU lab, publishing research as an undergrad — AIML here is the real thing, not just theory."',
        name: 'AI/ML Student',
        role: 'B.Tech — Artificial Intelligence & Machine Learning',
      },
    ],
  },
  {
    slug: 'csit',
    code: 'CSIT',
    name: 'Computer Science & Information Technology',
    short: 'CSIT',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'navy',
    tagline: 'Where computing meets enterprise systems.',
    hod: { name: 'Dr. D.B.K. Kamesh', title: 'Professor & Head of Department' },
  },
  {
    slug: 'it',
    code: 'IT',
    name: 'Information Technology',
    short: 'IT',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'green',
    tagline: 'Engineering enterprise IT.',
    hod: { name: 'Dr. N V Raja Sekhar Reddy', title: 'Professor & Head of Department' },
  },
  {
    slug: 'ece',
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    short: 'ECE',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'navy',
    tagline: 'Shaping the silicon and signals that connect the world.',
    hod: { name: 'Dr. V. Thrimurthulu', title: 'Professor & Head of Department, ECE' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/CixMnEPPIm9/',
        thumbnail: '/images/students/reel-ece.png',
        quote: '"From signal processing to FPGA design — every semester opened a new world. MLRIT gave me the depth I needed."',
        name: 'ECE Student',
        role: 'B.Tech — Electronics & Communication Engineering',
      },
    ],
  },
  {
    slug: 'eee',
    code: 'EEE',
    name: 'Electrical and Electronics Engineering',
    short: 'EEE',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'orange',
    tagline: 'Powering tomorrow — sustainably.',
    hod: { name: 'Prof. Ashok Kumar Cheeli', title: 'Professor & Head of Department' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/CixMnEPPIm9/',
        thumbnail: '/images/students/reel-ece.png',
        quote: '"Power systems, renewable energy, control circuits — EEE at MLRIT prepares you for the grid of the future."',
        name: 'EEE Student',
        role: 'B.Tech — Electrical & Electronics Engineering',
      },
    ],
  },
  {
    slug: 'mechanical',
    code: 'MECH',
    name: 'Mechanical Engineering',
    short: 'Mechanical',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'orange',
    tagline: 'Designing the machines that move our world.',
    hod: { name: 'Dr. J. Krishnaraj', title: 'Professor & Head of Department' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/C81FPqwNwv7/',
        thumbnail: '/images/students/reel-mech.png',
        quote: '"Workshop sessions made theory tangible. I went from reading about manufacturing to actually machining parts in semester two."',
        name: 'Mechanical Student',
        role: 'B.Tech — Mechanical Engineering',
      },
    ],
  },
  {
    slug: 'aeronautical',
    code: 'AERO',
    name: 'Aeronautical Engineering',
    short: 'Aeronautical',
    degree: 'B.Tech', duration: '4 Years', level: 'ug', accent: 'navy',
    tagline: 'Engineering flight — from drones to spacecraft.',
    hod: { name: 'Algam Sai Kumar', title: 'Head of Department, Aeronautical Engineering' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DGK1OMGyIop/',
        thumbnail: '/images/students/reel-aero.png',
        quote: '"Wind tunnel experiments, UAV builds, HAL visits — Aeronautical at MLRIT is an experience unlike any other engineering branch."',
        name: 'Aeronautical Student',
        role: 'B.Tech — Aeronautical Engineering',
      },
    ],
  },
  {
    slug: 'mba',
    code: 'MBA',
    name: 'Master of Business Administration',
    short: 'MBA',
    degree: 'MBA', duration: '2 Years', level: 'pg', accent: 'green',
    tagline: 'From engineering to enterprise.',
    hod: { name: 'Dr. N. Ramanjaneyulu', title: 'Professor & Head of MBA' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DWdgy0xDGvL/',
        thumbnail: '/images/students/campus-group.png',
        quote: '"Live consulting projects, industry mentors, dual specialisations — the MBA here bridges engineering thinking with business leadership."',
        name: 'MBA Student',
        role: 'MBA — Master of Business Administration',
      },
    ],
  },
  {
    slug: 'hs',
    code: 'H&S',
    name: 'Freshman Engineering',
    short: 'Freshman',
    degree: 'B.Tech (1st year)', duration: '1 Year', level: 'ug', accent: 'green',
    tagline: 'STEM — Science, Technology, Engineering and Math: education for global leadership.',
    hod: { name: 'Dr. Ch. Achi Reddy', title: 'Professor & Head, Department of Humanities and Sciences' },
    reels: [
      {
        reelUrl: 'https://www.instagram.com/reel/DWdgy0xDGvL/',
        thumbnail: '/images/students/campus-group.png',
        quote: '"First year set the foundation — maths, physics, communication, critical thinking. MLRIT starts you right before you specialise."',
        name: 'Freshman Student',
        role: 'B.Tech — Freshman Engineering (First Year)',
      },
    ],
  },
];

export function getDepartment(slug: string) {
  return DEPARTMENTS.find((d) => d.slug === slug);
}
