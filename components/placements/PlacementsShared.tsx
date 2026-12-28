'use client';

import { createContext, useContext } from 'react';
import { PLACEMENTS_SHARED } from '@/lib/content/pages/placements-data';

const Shared = createContext(PLACEMENTS_SHARED);

/** Filled once by the /placements layout; read by the contact card and the section menu. */
export const PlacementsSharedProvider = Shared.Provider;
export const usePlacementsShared = () => useContext(Shared);
