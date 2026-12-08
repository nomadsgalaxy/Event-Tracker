// help-content.ts — the user guide shown at /help, as plain data so the copy can be edited without
// touching layout. Written for staff who use the app, not for admins: Config, API keys and webhooks
// are covered by docs/SETUP.md, docs/API_KEYS.md and docs/REST_API.md instead.
//
// Text may use **double asterisks** around a UI label; the page renders those in bold. Nothing else
// is interpreted, so keep it to plain sentences.

export type HelpBlock =
  | { kind: 'p'; text: string }
  | { kind: 'steps'; items: string[] }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; head: [string, string]; rows: [string, string][] }
  | { kind: 'h'; text: string };

export interface HelpSection {
  id: string;
  title: string;
  blocks: HelpBlock[];
}

export const HELP_SECTIONS: HelpSection[] = [
  {
    id: 'signing-in',
    title: 'Signing in',
    blocks: [
      { kind: 'p', text: 'Use whichever sign-in your organisation has switched on.' },
      {
        kind: 'list',
        items: [
          '**Continue with Google** (or another provider your admin added). Use your work account; personal accounts are refused when the admin limits sign-in to company domains.',
          '**Email and password.** Local accounts must also use two-factor. On first sign-in you scan a QR code with an authenticator app, confirm a 6-digit code, and are shown recovery codes once. Save them.',
          '**Sign in with a passkey.** Type your email first, then choose the passkey button.',
        ],
      },
      { kind: 'p', text: 'Lost your phone? On the code screen choose **Lost your device? Use a recovery code**.' },
    ],
  },
  {
    id: 'getting-around',
    title: 'Getting around',
    blocks: [
      {
        kind: 'p',
        text: 'The main menu has **Dashboard**, **Calendar**, **Manifest**, **Scan-Pack**, **Sign-Off**, **Catalog** and **Reports**. Admins also see **Config**. On a phone the menu is a tab bar at the bottom.',
      },
      {
        kind: 'list',
        items: [
          'The **bell** shows things waiting on you.',
          '**Find** (Ctrl K) searches events by name, city, lead, venue or tag.',
          'Your **user menu** has **Account & Preferences**, **Activity log**, **Help** and **Log Off**.',
          '**Install** adds Event Tracker to your phone or desktop as an app.',
        ],
      },
    ],
  },
  {
    id: 'roles',
    title: 'What your role lets you do',
    blocks: [
      {
        kind: 'table',
        head: ['Role', 'Can do'],
        rows: [
          ['Read-only', 'View everything; manage only your own account, itinerary and calendar feed'],
          ['Authorized', 'Pack and unpack; assign cases to pallets'],
          ['Technician', 'Edit inventory, sign off, print labels, manage tags'],
          ['Lead', 'Edit the events you lead and see that team’s travel and hotel details'],
          ['Manager', 'Create and edit any event, see accommodations, manage user roles up to Manager'],
          ['Admin', 'Everything, including Config'],
        ],
      },
      { kind: 'p', text: 'These are the defaults. An admin can change what each role may do under Config.' },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    blocks: [
      {
        kind: 'p',
        text: 'The dashboard shows every show on a timeline, with a countdown, how much is packed, and weather warnings for the venue.',
      },
      {
        kind: 'list',
        items: [
          'Filter with **Overview**, **Drafts**, **Active**, **Upcoming**, **Past** and **Open flags**.',
          '**New event** starts a new show.',
          '**Import .ics** turns entries from a calendar file into draft events: choose the file, tick the events, then import.',
        ],
      },
    ],
  },
  {
    id: 'events',
    title: 'Events',
    blocks: [
      {
        kind: 'p',
        text: 'An event moves through these states: Draft, Upcoming, Staff only, Packing, Ready to ship, In transit, On site, Returning, Unpacking, Closed. **Staff only** is for shows where nothing ships.',
      },
      { kind: 'h', text: 'Create an event' },
      {
        kind: 'steps',
        items: [
          'Choose **New event**.',
          'Fill in the name, state and **Brief / Notes**.',
          'Schedule: start and end dates, doors open and close, daily hours, setup and teardown, timezone.',
          'Venue: name, address, booth number and size, point of contact, and whether the venue provides a power drop.',
          'Team: pick the **Lead**, then **Add team member** for everyone else and give each a role.',
          'Choose **Create**.',
        ],
      },
      {
        kind: 'p',
        text: 'If someone else edits the event while you have it open, you see **Changed elsewhere** and can choose **Save anyway**.',
      },
      { kind: 'h', text: 'The event page' },
      {
        kind: 'list',
        items: [
          '**Overview**: the brief, schedule, venue details and a forecast for the venue.',
          '**Team & Travel**: each person’s hotel and flight, train or drive legs, with live flight status.',
          '**Packing**: road cases, loose inventory and pallets.',
          '**Shipping**: outbound and return carrier, tracking number, pickup and arrival, and bills of lading.',
          '**Side events**: after-parties and community meetups.',
        ],
      },
      {
        kind: 'p',
        text: 'The strip at the top says **Ready**, **Not ready** or **Blocked**. Ready means everything is packed, there are no open flags and sign-off is done.',
      },
    ],
  },
  {
    id: 'travel',
    title: 'Your travel and hotel',
    blocks: [
      {
        kind: 'steps',
        items: [
          'Open the event, choose **Edit event**, then **Team & Travel**.',
          'Under your name choose **Flight**, **Train** or **Drive** for the outbound and return legs.',
          'For flights, type the flight number and choose **Look up flight** to fill in the times. Use **Add connection** for layovers.',
          'Fill in the hotel: name, confirmation number, check-in and check-out. If the team has stayed nearby before, tap the suggestion to fill it in.',
          'Save.',
        ],
      },
      {
        kind: 'p',
        text: 'Your travel and hotel details are private. The event lead and managers can see them. Teammates can ask with **Request travel info**, and you approve or deny from the bell.',
      },
      { kind: 'p', text: '**Print my itinerary** gives you a travel sheet. Leads can use **Print team itinerary**.' },
    ],
  },
  {
    id: 'packing',
    title: 'Packing a show',
    blocks: [
      { kind: 'h', text: '1. Assign cases' },
      {
        kind: 'steps',
        items: [
          'Go to **Manifest** and pick the event.',
          'Choose **Assign cases**, tick the road cases or road kits, and add any loose items.',
          'Choose **Save assignments**.',
        ],
      },
      {
        kind: 'p',
        text: 'A case that is out with another show is locked. If the dates overlap you are asked **Assign despite an overlap?**',
      },
      { kind: 'h', text: '2. Scan items into cases' },
      {
        kind: 'steps',
        items: [
          'Go to **Scan-Pack** and allow camera access.',
          'Scan the code on the road case.',
          'Scan each item as it goes in. Each one shows as packed.',
        ],
      },
      {
        kind: 'p',
        text: 'You can also type a code, use a handheld scanner, or tap an NFC tag. If a code isn’t recognised you can adopt it for an existing item or create a new item on the spot.',
      },
      { kind: 'h', text: '3. Print paperwork' },
      {
        kind: 'p',
        text: 'From **Manifest**, use **Print Manifest** for the packing list and **Print labels** for a 4×6 shipping label per case.',
      },
      { kind: 'h', text: '4. Sign off and ship (Lead or higher)' },
      {
        kind: 'steps',
        items: [
          'Go to **Sign-Off**. Events in Packing appear under outbound sign-off.',
          'Choose **Mark boxed** on each case, or **Box all cases**. Open flags must be resolved first.',
          'Choose **Ship Kit** and enter the carrier, tracking number and pickup date, and who released it.',
          'Confirm. The manifest is frozen as the record of what shipped and the event moves to On site.',
        ],
      },
    ],
  },
  {
    id: 'returning',
    title: 'Bringing a show home',
    blocks: [
      {
        kind: 'steps',
        items: [
          'Go to **Sign-Off**. Events in Unpacking appear under return sign-off.',
          'Sign off each item as it comes out, or use **Bulk Sign-off**. Mark anything damaged, missing, consumed or sold.',
          'Run the **Check-in sweep** to compare what came back with what shipped. Finalizing it raises a flag for each missing or damaged item.',
          'Choose **Unpack Complete**, then **Close event**.',
        ],
      },
    ],
  },
  {
    id: 'feedback',
    title: 'After the event: feedback',
    blocks: [
      {
        kind: 'p',
        text: 'Once a show has started, everyone on the team can rate the event, venue, hotel and breakfast and leave comments on the event page under **How was the event?** You get a reminder in the bell for two weeks after it ends. Leads can read the results under **Event Report**.',
      },
    ],
  },
  {
    id: 'catalog',
    title: 'Catalog',
    blocks: [
      {
        kind: 'list',
        items: [
          '**Roadcases**: each case, what’s in it, its weight and whether it is committed, available or retired.',
          '**Inventory**: individual items, with stock, reorder point, service dates and flag history. Filter by restock, repair queue or due for service.',
          '**Road Kits**: named groups of cases that usually travel together.',
        ],
      },
      {
        kind: 'p',
        text: '**Flag item** records a problem with an item and **Resolve flag** clears it. **Export CSV** and **Import CSV** move data in bulk; import shows a dry run before it changes anything.',
      },
    ],
  },
  {
    id: 'calendar',
    title: 'Calendar',
    blocks: [
      {
        kind: 'p',
        text: '**Calendar** shows events with their pickup, setup, teardown and traveller flights in year, month or week view.',
      },
      { kind: 'h', text: 'See events in your own calendar app' },
      {
        kind: 'steps',
        items: [
          'Open **Account & Preferences**, then **Preferences**, then **Calendar subscription**.',
          'Copy the **Your events + travel** link and subscribe to it in Google Calendar, Outlook or Apple Calendar.',
        ],
      },
      {
        kind: 'p',
        text: 'Managers also get a global schedule link. Regenerating a link makes a new one and switches off the old one.',
      },
    ],
  },
  {
    id: 'reports',
    title: 'Reports',
    blocks: [
      {
        kind: 'p',
        text: '**Reports** covers low stock, idle items, case use, open flags, damage and loss, staff assignments, the travel roster and feedback scores. **Export CSV** downloads the table you are looking at.',
      },
    ],
  },
  {
    id: 'account',
    title: 'Your account',
    blocks: [
      {
        kind: 'list',
        items: [
          '**Profile**: photo, display name, and accommodations such as dietary needs, allergies and emergency contacts.',
          '**Preferences**: preferred airport, home warehouse, units, date format, theme and calendar links.',
          '**Security**: password, two-factor, passkeys and linked sign-ins.',
        ],
      },
    ],
  },
  {
    id: 'problems',
    title: 'Common problems',
    blocks: [
      {
        kind: 'table',
        head: ['Problem', 'What to do'],
        rows: [
          ['“Email domain not allowed”', 'Sign in with your work account, not a personal one'],
          ['“Account deactivated”', 'Ask an admin to reactivate you'],
          ['Camera won’t start in Scan-Pack', 'Allow camera access for the site in your browser, then retry. The camera needs an https address'],
          ['A case is greyed out when assigning', 'It’s out with another show. Pick another or ask the lead'],
          ['Can’t box a case', 'It has an open flag. Resolve the flag first'],
          ['Can’t see a teammate’s hotel', 'Use Request travel info, or ask the event lead'],
          ['“Updating to the latest version…”', 'A new version was installed. The page reloads itself'],
        ],
      },
    ],
  },
];
