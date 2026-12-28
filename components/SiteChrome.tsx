'use client';

import { usePathname } from 'next/navigation';

import Chatbot, { type ChatbotText } from '@/components/Chatbot';
import Footer, { type FooterContent } from '@/components/Footer';
import { PageHeaderProvider, type HeaderOverride } from '@/lib/content/page-headers';
import { PreviewProvider } from '@/lib/preview/context';
import { BrochureProvider } from '@/lib/content/documents-client';
import { DEFAULT_BROCHURE } from '@/lib/content/documents-shared';
import Header, { type HeaderText } from '@/components/Header';
import type { SearchText } from '@/components/SearchOverlay';
import SideButtons, { type SideButtonsText } from '@/components/SideButtons';
import { QuickNavTitle } from '@/components/SideQuickNav';
import type { MenuItem } from '@/lib/content/menu';
import type { SITE_FOOTER } from '@/lib/content/pages/site-data';
import SmoothScroll from '@/components/SmoothScroll';
import CookieConsent from '@/components/CookieConsent';

/**
 * Site chrome — header, footer, floating buttons, chatbot — around every page
 * except the admin.
 *
 * The admin is a full-height two-pane editor: a fixed form beside an iframe of
 * the real site. Rendering the public header above it pushed that h-screen
 * layout below the fold, so the whole window scrolled and neither pane kept
 * its own scroll position. The chatbot and side buttons also floated over the
 * form. None of it belongs there — the preview iframe loads the real site and
 * brings its own chrome, which is the copy an editor actually wants to see.
 *
 * `children` is passed through as a prop, so pages stay server components and
 * keep their static rendering; only this wrapper ships to the client, and it
 * only reads the pathname.
 */
export default function SiteChrome({
  children,
  footer = {},
  footerText,
  menu,
  headerText,
  searchText,
  sideButtonsText,
  chatbotText,
  pageHeaders = {},
  brochureUrl = DEFAULT_BROCHURE,
}: {
  children: React.ReactNode;
  footer?: FooterContent;
  footerText: typeof SITE_FOOTER;
  menu: MenuItem[];
  headerText: HeaderText;
  searchText: SearchText;
  sideButtonsText: SideButtonsText;
  chatbotText: ChatbotText;
  pageHeaders?: Record<string, HeaderOverride>;
  /** Prospectus link, shared by the side button and the chatbot. */
  brochureUrl?: string;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin') ?? false;

  // The provider wraps the admin too: the live preview renders real pages.
  if (isAdmin)
    return (
      <BrochureProvider value={brochureUrl}>
        <PageHeaderProvider value={pageHeaders}>
          <PreviewProvider>{children}</PreviewProvider>
        </PageHeaderProvider>
      </BrochureProvider>
    );

  return (
    <BrochureProvider value={brochureUrl}>
    <PageHeaderProvider value={pageHeaders}>
    {/* The draft store lives here, not on one page: the editor previews any
        route now, and <Copy> on a secondary page needs the same store the
        homepage sections use. Outside the preview iframe it does nothing. */}
    <PreviewProvider>
      <SmoothScroll />
      <Header menu={menu} text={headerText} search={searchText} />
      <main className="pt-[var(--header-h)]">
        <QuickNavTitle.Provider value={headerText.quickNavTitle}>{children}</QuickNavTitle.Provider>
      </main>
      <Footer {...footer} text={footerText} />
      <SideButtons brochureUrl={brochureUrl} text={sideButtonsText} />
      <Chatbot brochureUrl={brochureUrl} text={chatbotText} />
      <CookieConsent />
    </PreviewProvider>
    </PageHeaderProvider>
    </BrochureProvider>
  );
}
