'use client';

import PageHeader from '@/components/PageHeader';
import type { TRANSPORT } from '@/lib/content/pages/campus-data';

export default function TransportHero({ d }: { d: typeof TRANSPORT }) {
  return (
    <PageHeader
      variant="navy"
      tone="dark"
      eyebrow={d.eyebrow}
      title={d.title}
      italic={d.titleItalic}
      dek={d.intro}
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Campus', href: '/campus' },
        { label: 'Transport' },
      ]}
    />
  );
}
