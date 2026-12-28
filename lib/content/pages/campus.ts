import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import { TRANSPORT } from './campus-data';

/** New sections, keyed `page/section`. */
export const CAMPUS_SECTIONS = {
  'campus/transport': auto('Campus — Transport', '/campus/transport', TRANSPORT, {
    routeCount: 'Route count (keep {shown} and {total})',
    noResults: 'Message when no route matches (keep {search})',
    destination: 'Destination shown after the arrow',
    stopCount: 'Stop count (keep {count})',
    distance: 'Distance (keep {km})',
    mapFollow: 'Map button: follow the bus',
    mapFree: 'Map button: free view',
    mapOverview: 'Map button: whole route',
    mapStartsAt: 'Map caption before the first stop',
    mapPassed: 'Map caption during the trip',
    mapArrived: 'Map caption at the end',
    mapNow: 'Stop list: current stop tag',
    inchargesLabel: 'Label on each transport incharge',
    'routes.routeNumber': 'Route number (the map path is matched by this number)',
    'routes.stops': 'Stops in order',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const CAMPUS_EXTRA: Record<string, Extra> = {};
