import type { Row } from './lists';

// Bundled content of the About pages. These are the page's fallback and the
// source of the seed migration, so the admin starts out with exactly what the
// site shows today.

export const DEFAULT_MILESTONES: readonly Row[] = [
  { id: '2005', year: '2005', title: 'Foundation Stone', description: 'MLR Institute of Technology established under KMR Educational Society at Dundigal, Hyderabad.', image: '/images/about/milestone-2005.jpg' },
  { id: '2008', year: '2008', title: 'First Graduation', description: 'First batch of B.Tech graduates step out — placed across Wipro, Infosys and TCS.', image: '/images/about/milestone-2008.jpg' },
  { id: '2012', year: '2012', title: 'NBA Cycle Begins', description: 'CSE, ECE and Mechanical programmes earn first NBA accreditation cycle.', image: '/images/about/milestone-2012.jpg' },
  { id: '2017', year: '2017', title: 'IPFC Established', description: 'Intellectual Property Facilitation Centre opens to support patent filings and IPR awareness.', image: '/images/about/milestone-2017.jpg' },
  { id: '2019', year: '2019', title: 'NAAC Accreditation', description: 'Institutional NAAC accreditation granted — recognises overall quality.', image: '/images/about/milestone-2019.jpg' },
  { id: '2022', year: '2022', title: 'Autonomous Status', description: 'UGC grants autonomous status — institution designs its own regulations.', image: '/images/about/milestone-2022.jpg' },
  { id: '2025', year: '2025', title: 'Two Decades', description: 'MLRIT crosses 20 years with 7,000+ alumni placed across the world.', image: '/images/about/milestone-2025.jpg' },
  { id: '2026', year: '2026', title: 'Trishna 2K26', description: '21st Annual Day — 621 placement offers and a ₹51 LPA top package mark the strongest season yet.', image: '/images/about/milestone-2026.jpg' },
];

export const DEFAULT_RANKING_STATS: readonly Row[] = [
  { id: 'naac', value: 'NAAC', label: 'Institutional Accreditation', sub: 'National Assessment & Accreditation Council' },
  { id: 'nba', value: 'NBA', label: 'Programme Accreditation', sub: 'CSE · ECE · EEE · MECH · IT' },
  { id: 'nirf', value: 'NIRF', label: 'National Ranking', sub: '201–300 band · Engineering category' },
  { id: 'aicte', value: 'AICTE', label: 'Regulatory Approval', sub: 'All India Council for Technical Education' },
  { id: 'ugc', value: 'UGC', label: 'Autonomous Status', sub: 'University Grants Commission' },
  { id: 'alumni', value: '7,000+', label: 'Alumni Placed', sub: 'Across India and globally' },
  { id: 'offers', value: '621', label: 'Placement Offers', sub: '2025–26 season' },
  { id: 'package', value: '₹51 LPA', label: 'Top Package', sub: 'Highest offer 2025–26' },
];

export const DEFAULT_AWARDS: readonly Row[] = [
  { id: 'best-engineering-college-2024', year: '2024', title: 'Best Engineering College — Telangana', org: 'Education Today Awards' },
  { id: 'nba-renewal-2023', year: '2023', title: 'NBA Accreditation Renewal', org: 'National Board of Accreditation' },
  { id: 'ugc-autonomous-2022', year: '2022', title: 'UGC Autonomous Status Granted', org: 'University Grants Commission' },
  { id: 'ipfc-coe-2021', year: '2021', title: 'IPFC Centre of Excellence', org: 'Intellectual Property India' },
  { id: 'naac-2019', year: '2019', title: 'NAAC Institutional Accreditation', org: 'NAAC, Bengaluru' },
  { id: 'nirf-2018', year: '2018', title: 'NIRF Engineering Rankings — 201–300', org: 'Ministry of Education, India' },
];

export const DEFAULT_LEADERS: readonly Row[] = [
  {
    id: 'marri-laxman-reddy',
    tag: 'Founder',
    name: 'Sri Marri Laxman Reddy',
    role: 'Founder, KMR Educational Society',
    image: '/images/leadership/marri-laxman-reddy.jpg',
    message: 'Our founding vision was simple — give every student from Telangana access to world-class engineering education, right here at home. In 2005, we laid the foundation stone at Dundigal with a single promise: right education, bright placements.',
    accent: '#01741f',
  },
  {
    id: 'marri-rajashekhar-reddy',
    tag: 'Patron',
    name: 'Sri Marri Rajashekhar Reddy',
    role: 'Founder Secretary · MLA, Malkajgiri',
    image: '/images/leadership/marri-rajashekhar-reddy.jpg',
    message: 'MLRIT stands as proof that public service and quality education can go hand in hand. We continue to invest in infrastructure, faculty and student welfare because we believe every engineer we produce is a gift to the nation.',
    accent: '#015416',
  },
];
