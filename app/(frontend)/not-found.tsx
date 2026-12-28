import Link from 'next/link';
import { getPageData } from '@/lib/content/page-data';
import { SITE_NOT_FOUND } from '@/lib/content/pages/site-data';

export default async function NotFound() {
  const d = await getPageData('site/not-found', SITE_NOT_FOUND);
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="font-mono text-[0.72rem] tracking-[0.18em] uppercase text-muted mb-4">
          {d.code}
        </div>
        <h1 className="font-serif font-bold text-foreground text-3xl mb-4">
          {d.title}
        </h1>
        <p className="text-muted text-[0.95rem] mb-8 leading-relaxed">
          {d.message}
        </p>
        <Link
          href={d.buttonHref}
          className="inline-flex px-5 py-2.5 rounded-full bg-primary text-white text-[0.85rem] font-semibold hover:bg-primary/90 transition-colors"
        >
          {d.buttonLabel}
        </Link>
      </div>
    </div>
  );
}
