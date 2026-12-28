import type { Metadata } from 'next';
import TransportHero from './TransportHero';
import TransportRoutes from './TransportRoutes';
import { getPageData } from '@/lib/content/page-data';
import { TRANSPORT } from '@/lib/content/pages/campus-data';

export const metadata: Metadata = {
  title: 'Transport — MLRIT',
  description:
    'Institute-operated bus services connecting Hyderabad to the MLRIT campus at Dundigal. Find your route, stops and timings.',
};

export default async function TransportPage() {
  const d = await getPageData('campus/transport', TRANSPORT);
  return (
    <div className="min-h-screen tracking-[0.015em]" style={{ background: '#FAF9F5' }}>
      <TransportHero d={d} />
      <TransportRoutes d={d} />
    </div>
  );
}
