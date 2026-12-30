/** The About sub-navigation. Imported by a client component, so it stays small. */
export const ABOUT_NAV = {
  tabs: [
    { label: 'Overview', href: '/about' },
    { label: 'Vision & Mission', href: '/about/vision-mission/vision-mission' },
    { label: 'Legacy', href: '/about/legacy' },
    { label: 'Timeline', href: '/about/timeline' },
    { label: 'Rankings & Awards', href: '/about/rankings-awards' },
    { label: 'Internal Governance', href: '/about/internal-governance' },
    { label: 'Council of Deans and Heads', href: '/about/composition' },
  ],
  jumpLinks: [
    { page: '/about', label: 'Our Story', anchor: 'story' },
    { page: '/about', label: 'Six Pillars', anchor: 'pillars' },
    { page: '/about/vision-mission/vision-mission', label: 'Vision', anchor: 'vision' },
    { page: '/about/vision-mission/vision-mission', label: 'Mission', anchor: 'mission' },
    { page: '/about/vision-mission/vision-mission', label: 'Core Values', anchor: 'values' },
    { page: '/about/rankings-awards', label: 'Accreditations', anchor: 'stats' },
    { page: '/about/rankings-awards', label: 'Awards', anchor: 'awards' },
  ],
};

export const jumpLinksFor = (nav: typeof ABOUT_NAV, page: string) =>
  nav.jumpLinks.filter((l) => l.page === page).map((l) => ({ id: l.anchor, label: l.label }));
