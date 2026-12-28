import type { Metadata } from 'next';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import DocActions from '@/components/examinations/DocActions';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { NOTIFICATIONS } from '@/lib/content/pages/examinations-data';

export const metadata: Metadata = {
  title: 'Notifications — Examinations — MLRIT',
  description: 'Examination notifications from the Controller of Examinations at MLRIT — results, revaluation and mark verifications.',
};

const BADGE_STYLES: Record<string, string> = {
  Results:      'bg-blue-50 border-blue-200 text-blue-700',
  Revaluation:  'bg-orange-50 border-orange-200 text-primary',
  Verification: 'bg-green-50 border-green-200 text-secondary',
  Notice:       'bg-warm-light border-border text-muted',
};

export default async function NotificationsPage() {
  const row = await getSection('examinations', 'notifications').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/notifications', NOTIFICATIONS);
  return (
    <>
      <ExaminationsHero
        title="Exam"
        italic="Notifications."
        dek="Results announcements, mark verifications, revaluation deadlines and other notifications from the COE office."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Notifications' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/notifications" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'notifications', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      <section id="notifications" className="bg-warm-light min-h-[60vh] py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">

          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">
              {d.notificationList.length} {d.countUnit}
            </span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.04]">
              {d.headingLead}{' '}<span className="font-display italic font-medium text-primary">{copy('notifications', 'notifications.')}</span>
            </h2>
            <p className="mt-3 text-muted text-[0.93rem] max-w-[620px] leading-relaxed">{copy('resultsDeclarationsMarkVerifications', 'Results declarations, mark verifications and revaluation notices. Use View to open in-browser or Download to save a copy.')}</p>
          </Reveal>

          <Stagger className="mt-6 md:mt-10 space-y-3" delay={0.04}>
            {d.notificationList.map((n, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl border border-border px-4 py-3 md:px-5 md:py-4 flex items-center gap-3 md:gap-4 hover:border-secondary/40 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[0.6rem] font-mono font-bold tracking-widest uppercase ${BADGE_STYLES[n.category] ?? BADGE_STYLES.Notice}`}>
                        {n.category}
                      </span>
                      {n.isNew && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[0.58rem] font-bold tracking-wide uppercase">
                          <span className="w-1 h-1 rounded-full bg-secondary animate-pulse" />{copy('new', 'New')}</span>
                      )}
                      <span className="font-mono text-[0.62rem] text-muted tracking-wide">{n.date}</span>
                    </div>
                    <p className="font-sans font-semibold text-foreground text-[0.88rem] leading-snug truncate" title={n.title}>
                      {n.title}
                    </p>
                  </div>
                  <DocActions
                    href={n.pdf}
                    viewLabel={copy('view', 'View')}
                    downloadLabel={copy('download', 'Download')}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal preset="up" delay={0.2}>
            <div className="mt-6 p-4 md:mt-8 md:p-5 rounded-xl border border-border bg-white flex items-start gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-secondary shrink-0 mt-0.5" aria-hidden>
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 7v5M8 5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <p className="text-muted text-[0.85rem] leading-relaxed">
                {d.noteIntro}{' '}
                <a href={d.emailLink} className="text-secondary font-semibold hover:underline">{copy('coeMlrinstitutionsAcIn', 'coe@mlrinstitutions.ac.in')}</a>{' '}
                {d.noteMiddle}{' '}
                <a href={d.phoneLink} className="text-secondary font-semibold hover:underline">
                  {d.phone}
                </a>.
              </p>
            </div>
          </Reveal>

        </div>
      </section>

        </div>
      </div>
    </>
  );
}
