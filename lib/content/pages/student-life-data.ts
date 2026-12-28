import { VIRTUAL_TOUR_CATEGORIES, VIRTUAL_TOUR_LOCATIONS } from '../../virtual-tour-data';

/** Added to the existing student-life/overview section. */
export const STUDENT_LIFE_OVERVIEW = {
  heroImage: '/images/campus/life-at-mlr-overview-bg.jpg',
  personImage: '/images/student-life/hero-person.png',
  personAlt: 'MLRIT Chairman',
  heroQuote: 'Where everything falls right in place with time and people',
  memoryPhotos: [
    { image: '/images/students/students-laughing.png', alt: 'Students sharing a laugh on campus' },
    { image: '/images/campus/canteen-friends.png', alt: 'Friends at the MLRIT canteen' },
    { image: '/images/students/club-event.png', alt: 'Students at a club event' },
    { image: '/images/students/campus-steps.png', alt: 'Students on the campus steps' },
    { image: '/images/sports/football-team.png', alt: 'MLRIT football team' },
    { image: '/images/students/campus-group.png', alt: 'A group of MLRIT students on campus' },
    { image: '/images/campus/graduation.png', alt: 'Graduation day at MLRIT' },
  ],
  welcomeJoiner: 'at',
  stats: [
    { value: '20+', label: 'Student Clubs' },
    { value: '5000+', label: 'Students' },
    { value: '30+', label: 'Annual Events' },
    { value: '18+', label: 'Sports Teams' },
  ],
  engagementsImage: '/images/campus/campus-life-collage.png',
  engagementsAlt: 'Students celebrating on campus — classroom, canteen, and sports',
};

export const DISCOVER_MLR = {
  eyebrow: 'Virtual Campus Tour',
  heading: 'Explore MLRIT,',
  headingItalic: 'from wherever you are.',
  intro:
    'Step inside every corner of our campus through official 360° panoramas — classrooms, labs, sports facilities, and more.',
  loadingText: 'Loading tour…',
  errorTitle: 'Tour unavailable',
  errorText: 'This 360° view could not be loaded. Please try visiting',
  errorLinkLabel: 'the official tour page',
  errorLink: '/old/virtual-tour',
  errorTextEnd: 'directly.',
  locations: VIRTUAL_TOUR_LOCATIONS.map(({ title, category, embedUrl, iframeTitle }) => ({
    tab: VIRTUAL_TOUR_CATEGORIES[category],
    title,
    embedUrl,
    iframeTitle,
  })),
};

export const FACILITIES = {
  eyebrow: 'On-Campus Facilities',
  exploreLabel: 'EXPLORE',
  galleryHint: 'drag or use ← → keys',
  facilities: [
    {
      title: 'Green Campus',
      tag: '31 Acres · Solar Powered',
      description:
        'A lush 31-acre solar-powered campus in Dundigal — tree-lined pathways, open sports grounds, and natural ventilation across every building. Designed to reduce carbon footprint while giving students a calm, green space to learn and grow.',
      cover: '/images/campus/entrance.png',
    },
    {
      title: 'Cafeteria',
      tag: '8 AM – 8 PM · Multi-cuisine',
      description:
        'A spacious open-air dining hall serving South Indian, North Indian, and continental meals from 8 AM to 8 PM. Outdoor stalls by Nescafé, Frankie, and local vendors keep the campus buzzing all day.',
      cover: '/images/facilities/campus/cafeteria-round-tables.jpg',
    },
    {
      title: 'STI Hub',
      tag: 'Innovation · Startups',
      description:
        'The Student Technology and Innovation Hub is supported by AIM — Atal Innovation Mission. It provides co-working space, prototyping labs, and mentorship to student entrepreneurs and research teams.',
      cover: '/images/facilities/campus/sti-hub-exterior.jpg',
    },
    {
      title: 'Library',
      tag: 'Books · Journals · Digital',
      description:
        'The Marri Balreddy Library spans two floors with over 50,000 volumes, subscriptions to IEEE and Springer journals, a digital kiosk for self-checkout, and quiet reading zones where students can focus without distraction.',
      cover: '/images/facilities/campus/library-atrium.jpg',
    },
    {
      title: 'Hospital',
      tag: 'On-Campus Medical',
      description:
        'A fully staffed on-campus hospital offering free medical care to all students and hostel residents, 24/7. From first aid to specialist referrals — healthcare is always within walking distance.',
      cover: '/images/facilities/campus/hospital-beds.png',
    },
    {
      title: 'Stationery',
      tag: 'Campus Store',
      description:
        'The campus stationery store stocks textbooks, lab supplies, stationery, and electronics accessories — everything you need for coursework, available right on campus at affordable prices.',
      cover: '/images/facilities/campus/stationery-store-1.jpg',
    },
    {
      title: 'ATM',
      tag: 'Banking · On-Campus',
      description:
        'A bank ATM is located on campus for 24/7 cash access. No need to travel off campus — banking essentials are available right where you study.',
      cover: '/images/facilities/campus/atm-1.jpg',
    },
  ],
  photos: [
    { facility: 'Green Campus', image: '/images/campus/campus-building-front.png' },
    { facility: 'Green Campus', image: '/images/campus/campus-aerial.png' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/cafeteria-entrance.jpg' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/cafeteria-benches.jpg' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/food-court-outdoor.jpg' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/cafeteria-1.jpg' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/cafeteria-2.jpg' },
    { facility: 'Cafeteria', image: '/images/facilities/campus/cafeteria-3.jpg' },
    { facility: 'STI Hub', image: '/images/facilities/campus/sti-hub-1.jpg' },
    { facility: 'STI Hub', image: '/images/facilities/lab-wind-tunnel.png' },
    { facility: 'STI Hub', image: '/images/facilities/campus/sti-hub-2.jpg' },
    { facility: 'STI Hub', image: '/images/facilities/campus/sti-hub-3.jpg' },
    { facility: 'STI Hub', image: '/images/facilities/campus/sti-hub-4.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-stacks-new.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-reading-new.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-students-1.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-students-2.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-entrance-new.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-kiosk.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-arrivals.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-circulation.jpg' },
    { facility: 'Library', image: '/images/facilities/campus/library-thesis.jpg' },
    { facility: 'Stationery', image: '/images/facilities/campus/stationery-store-2.jpg' },
    { facility: 'Stationery', image: '/images/facilities/campus/stationery-store-3.jpg' },
  ],
};
