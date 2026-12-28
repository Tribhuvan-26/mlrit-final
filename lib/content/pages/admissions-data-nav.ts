// In its own file because AdmissionsQuickNav, a client component, imports it.

export const ADMISSIONS_QUICK_NAV = {
  links: [
    { label: 'Overview', link: '/admissions' },
    { label: 'Why MLRIT', link: '/admissions/why-mlrit' },
    { label: 'How to Apply', link: '/admissions/how-to-apply' },
    { label: 'Eligibility', link: '/admissions/eligibility' },
    { label: 'Counselling', link: '/admissions/counselling' },
    { label: 'Fee Structure', link: '/admissions/fees' },
    { label: 'Scholarships', link: '/admissions/scholarships' },
    { label: 'Support', link: '/admissions/support' },
  ],
  sectionLinks: [
    { page: '/admissions/counselling', anchor: 'process', label: 'Admission Process' },
    { page: '/admissions/counselling', anchor: 'schedule', label: 'Counselling Schedule' },
    { page: '/admissions/counselling', anchor: 'documents', label: 'Documents' },
    { page: '/admissions/counselling', anchor: 'cutoff', label: 'Cutoff Ranks' },
    { page: '/admissions/counselling', anchor: 'instructions', label: 'Instructions' },
    { page: '/admissions/counselling', anchor: 'bcategory', label: 'B-Category' },
    { page: '/admissions/fees', anchor: 'fees', label: 'Fee Structure' },
    { page: '/admissions/fees', anchor: 'other', label: 'Other Fees' },
  ],
};

export const ACADEMICS_QUICK_NAV = {
  links: [{ label: 'Overview', link: '/academics' }],
  sectionLinks: [
    { page: '/academics', anchor: 'framework', label: 'Framework' },
    { page: '/academics', anchor: 'explore', label: 'Explore' },
  ],
};

/** The links to parts of one page, for its side navigation. */
export const sectionsOf = (nav: typeof ADMISSIONS_QUICK_NAV, page: string) =>
  nav.sectionLinks.filter((s) => s.page === page).map((s) => ({ id: s.anchor, label: s.label }));
