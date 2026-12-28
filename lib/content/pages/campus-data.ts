import { BUS_ROUTES } from '../../transport-routes';

export const TRANSPORT = {
  eyebrow: 'Campus Transport',
  title: 'College Bus Routes',
  titleItalic: '27 routes, Hyderabad to Dundigal',
  intro:
    'Institute-operated bus services connecting Hyderabad, Secunderabad and Sangareddy to the MLRIT campus at Dundigal. Find the bus that passes your area, preview its path on the map and call the route incharge directly.',
  searchPlaceholder: 'Search your area or stop, e.g. Miyapur',
  routeCount: '{shown} of {total} routes',
  noResults: 'No route stops at “{search}”. Try an area name such as Miyapur, Uppal or Ameerpet.',
  viaLabel: 'via',
  routeLabel: 'Route',
  destination: 'MLRIT',
  stopCount: '{count} stops',
  distance: 'approx. {km} km by road',
  inchargeLabel: 'Route Incharge',
  driverLabel: 'Driver',
  mapNote:
    'The map is an animated preview of the route, not live GPS tracking. Stop positions are approximate — for pick-up timings, call the route incharge.',
  mapUnavailable: 'Map unavailable for this route.',
  mapFollow: 'Follow',
  mapFree: 'Free',
  mapOverview: 'Overview',
  mapStartsAt: 'Starts at',
  mapPassed: 'Passed',
  mapArrived: 'Arrived',
  mapNow: 'Now',
  inchargesHeading: 'Transport Incharges',
  inchargesLabel: 'Transport Incharge',
  incharges: [
    { name: 'Mr. J Pradeep', phone: '97039 95722' },
    { name: 'Mr. Hanmandhulu', phone: '91604 04652' },
  ],
  footnote:
    'Routes and contacts verified from mlrit.ac.in/campus-life/transport-facility/ · Confirm current details with the transport office.',
  routes: BUS_ROUTES.map(({ routeNumber, stops, inchargeName, inchargeContact, driverName, driverContact }) => ({
    routeNumber,
    stops,
    inchargeName,
    inchargeContact,
    driverName,
    driverContact,
  })),
};
