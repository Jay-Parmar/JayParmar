interface ProjectStep {
  id: string;
  name: string;
  text: string;
  preview?: string;
}

export const projectSections = {
  what: 'Workflow',
  how: "How it's built",
  stack: 'Built with',
};

export const contentsLabel = 'On this page';
export const publicCodeLabel = 'Public code';

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  stack: string[];
  facts: string[];
  where?: string;
  code?: string;
  featured?: boolean;
  page?: { steps: ProjectStep[]; how: string[] };
}

export const projects: Project[] = [
  {
    slug: 'hirejutsu',
    name: 'hirejutsu',
    tagline: 'Ranks job openings against your resume and explains the 10 closest matches each morning.',
    year: '2026',
    stack: ['Python', 'SQLite', 'pytest', 'Playwright'],
    facts: ['629 company career pages', '15 applicant tracking systems', '2,000+ tests'],
    code: 'https://github.com/Jay-Parmar/hirejutsu',
    featured: true,
    page: {
      steps: [
        {
          id: 'collect',
          name: 'Collect openings',
          preview: 'Company sites and job boards',
          text: 'Reads 629 company career pages across 15 applicant tracking systems, including Greenhouse, Lever, Ashby and Workday. It also checks 9 remote job boards and Hacker News, and skips reposted, evergreen and closed listings.',
        },
        {
          id: 'rank',
          name: 'Rank matches',
          preview: 'Six signals for each opening',
          text: 'Checks eligibility, including work permits, and scores each opening against your resume. Each morning you get the 10 best matches and a reason for each pick.',
        },
        {
          id: 'review',
          name: 'Review and apply',
          preview: 'Forms you check before submitting',
          text: 'Fills Workday, Greenhouse, Lever and Ashby forms in a browser you control. You review and submit. It tracks applications, follow-ups and referrals, and prepares interview notes when you get an interview.',
        },
      ],
      how: [
        'Ranking is a weighted mix of six parts: skills (rarer ones count more), TF-IDF similarity to the resume, title, seniority, freshness and location.',
        'The app is a local web app served on 127.0.0.1 by the standard library, in a browser window with a profile of its own.',
        'Form filling drives that window with Playwright and never signs in, ticks a consent box or clicks Submit.',
        'Requests to each site are paced, and a site that asks it to slow down is left alone for as long as it asks.',
        'Everything stays on your computer. Nothing is sent anywhere unless you turn it on.',
      ],
    },
  },
  {
    slug: 'pin-and-frame',
    name: 'Pin & Frame',
    tagline: 'Explore a trip on a map and open any stop to see the photos and videos you took there.',
    year: '2026',
    stack: ['React', 'TypeScript', 'MapLibre', 'Django REST Framework', 'PostgreSQL'],
    facts: ['3 import sources', 'Duplicate files appear once', 'Search by place, trip or caption'],
    code: 'https://github.com/Jay-Parmar/Pin-and-Frame',
    page: {
      steps: [
        {
          id: 'import',
          name: 'Bring the photos together',
          text: 'Import files from a phone, Google Takeout or an Instagram export. If the same file turns up under different names, you only review it once.',
        },
        {
          id: 'review',
          name: 'Match photos to stops',
          text: 'The journal checks dates and GPS coordinates against the trip. If two stops fit, it leaves the choice to you. Review the suggestions and approve a batch together.',
        },
        {
          id: 'explore',
          name: 'Retrace the trip',
          text: 'Follow the stops in order on the map or jump to a place with a caption search. Open its gallery to edit captions, save favorites and play clips.',
        },
      ],
      how: [
        'I used a unique file hash in PostgreSQL so repeated imports can reuse an existing photo even if the filename changes.',
        'Django checks the version of every photo and the destination stop in one transaction. If another tab changed either, the whole batch stays untouched.',
        'I split routes at the international date line so a short hop across the Pacific never draws a line across the rest of the world.',
      ],
    },
  },
  {
    slug: 'foodhub-sniffer',
    name: 'FoodHub Sniffer',
    tagline: "Puts a cafe's Zomato and Swiggy orders on one board, with an alarm that keeps ringing until someone sees a new order.",
    year: '2026',
    stack: ['Kotlin', 'Android', 'JUnit', 'GitHub Actions'],
    facts: ['Both apps on one board', '36 tests', 'CI on every push'],
    code: 'https://github.com/Jay-Parmar/FoodHub',
    page: {
      steps: [
        {
          id: 'capture',
          name: 'Read notifications',
          text: 'The Zomato and Swiggy order APIs are restricted to partners. The app reads the notifications their partner apps already post on the cafe phone and can export the captured fields for inspection.',
        },
        {
          id: 'board',
          name: 'Combine orders',
          text: "Shows orders from both apps on one board, with a card for each order's status and amount and a count of today's orders.",
        },
        {
          id: 'alert',
          name: 'Alert the counter',
          text: 'Each new order triggers one audible alarm. It rings until someone stops it or two minutes pass.',
        },
      ],
      how: [
        'A notification listener service saves notifications from the apps you pick to a JSON Lines store.',
        'A pure Kotlin parser turns captures into orders, and the board and alarm rules are unit tested.',
        'GitHub Actions runs the tests and lint and builds a debug APK on every push.',
      ],
    },
  },
  {
    slug: 'ens-meeting-bridge',
    name: 'ENS Meeting Bridge',
    tagline: 'Video meetings that start from an alert.',
    year: '2026',
    stack: ['FastAPI', 'SQLAlchemy', 'LiveKit', 'Redis'],
    facts: [
      'Moved blocking lookups off the event loop',
      'Batched queries that drained the DB pool',
      "Bounded WebSocket sends so one dead socket can't wedge the API",
    ],
    where: 'built at ESSI',
  },
  {
    slug: 'poker-planner',
    name: 'Poker Planner',
    tagline: 'Real-time rooms where a team votes on Jira ticket estimates together and sees the spread as votes land.',
    year: '2021',
    stack: ['Django REST', 'AngularJS', 'PostgreSQL'],
    facts: [],
  },
];
