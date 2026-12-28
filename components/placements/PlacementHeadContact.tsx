'use client';

import { usePlacementsShared } from '@/components/placements/PlacementsShared';

// Head of Placements contact card shown in every /placements hero. Edited in
// "Contact card and section menu", not the contacts list on the support page.
export default function PlacementHeadContact({ className = '' }: { className?: string }) {
  const c = usePlacementsShared();
  return (
    <div
      className={`w-full max-w-[360px] rounded-2xl border border-white/20 bg-black/40 backdrop-blur-md p-5 text-white ${className}`}
    >
      <div className="font-sans font-extrabold text-[1.05rem] leading-tight">{c.contactName}</div>
      <div className="mt-1 text-white/75 text-[0.88rem] leading-snug">{c.contactDesignation}</div>
      <div className="mt-3 space-y-1 text-[0.88rem]">
        <div>
          <span className="text-white/60">{c.mobileLabel} </span>
          <a href={`tel:${c.dialNumber}`} className="hover:underline">{c.mobile}</a>
        </div>
        <div className="break-all">
          <span className="text-white/60">{c.emailLabel} </span>
          <a href={`mailto:${c.email}`} className="hover:underline">{c.email}</a>
        </div>
      </div>
    </div>
  );
}
