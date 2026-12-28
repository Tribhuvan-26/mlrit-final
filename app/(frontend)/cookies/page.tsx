import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { applyContent } from '@/lib/content/apply';
import { getSection } from '@/lib/content/client';
import { SITE_COOKIES } from '@/lib/content/pages/site-data';
import { asText } from '@/lib/content/values';
import { listFrom, text } from '@/lib/content/lists';
import { DEFAULT_COOKIES, DEFAULT_COOKIE_CLOSING, DEFAULT_COOKIE_INTRO } from '@/lib/content/cookies-data';

export const metadata: Metadata = {
  title: 'Cookie policy — MLRIT',
  description: 'The cookies the MLRIT website sets, and why.',
};

export default async function CookiesPage() {
  const row = await getSection('site', 'cookies').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const labels = applyContent(SITE_COOKIES, c);
  const cookies = listFrom(c.cookies, DEFAULT_COOKIES).filter((k) => text(k, 'name'));
  return (
    <>
      <PageHeader
        eyebrow={asText(c.eyebrow, 'Legal')}
        title={asText(c.titleLead, 'How we use')}
        italic={asText(c.titleAccent, 'cookies.')}
        dek={asText(c.intro, DEFAULT_COOKIE_INTRO)}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Cookie policy' }]}
        variant="green"
      />
      <section className="bg-white py-10 md:py-16">
        <div className="w-full max-w-4xl px-6 md:px-10 lg:px-12">
          {cookies.length > 0 && (
            <div className="space-y-4">
              {cookies.map((k) => (
                <div key={k.id} className="rounded-2xl border border-border bg-warm-light p-5 md:p-6">
                  <h2 className="font-mono text-[0.95rem] font-bold text-foreground">{text(k, 'name')}</h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/80">{text(k, 'purpose')}</p>
                  <dl className="mt-3 grid gap-1 font-mono text-[0.72rem] tracking-wide text-muted uppercase">
                    <div><dt className="inline font-bold">{labels.durationLabel} </dt><dd className="inline">{text(k, 'duration')}</dd></div>
                    <div><dt className="inline font-bold">{labels.kindLabel} </dt><dd className="inline">{text(k, 'kind')}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
          )}
          <p className="mt-8 text-[0.95rem] leading-relaxed text-foreground/80">{asText(c.closing, DEFAULT_COOKIE_CLOSING)}</p>
        </div>
      </section>
    </>
  );
}
