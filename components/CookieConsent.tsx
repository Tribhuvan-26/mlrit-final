'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'mlrit_cookies_accepted';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[600] w-[calc(100%-2rem)] max-w-sm bg-paper border border-border rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 font-sans"
    >
      <p className="flex-1 text-xs text-muted leading-relaxed">
        This website uses cookies to improve your experience.
      </p>
      <button
        onClick={accept}
        className="shrink-0 text-xs font-semibold text-white bg-primary rounded-lg px-3.5 py-2 hover:bg-[#f06a14] active:bg-[#c44b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Accept
      </button>
    </div>
  );
}
