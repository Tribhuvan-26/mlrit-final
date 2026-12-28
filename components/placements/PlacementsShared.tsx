'use client';

import { createContext, useContext } from 'react';
import { PLACEMENTS_SHARED } from '@/lib/content/pages/placements-data';

const Shared = createContext(PLACEMENTS_SHARED);

/** Filled once by the /placements layout; read by the contact card and the section menu. */
export function PlacementsSharedProvider({ value, children }: { value: typeof PLACEMENTS_SHARED; children: React.ReactNode }) {
  return <Shared.Provider value={value}>{children}</Shared.Provider>;
}

export const usePlacementsShared = () => useContext(Shared);
