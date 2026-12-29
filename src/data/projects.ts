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
    slug: 'pocketdisco',
    name: 'PocketDisco',
    tagline: 'Join a private listening room, chat with friends and catch up on missed messages when you reconnect.',
    year: '2026',
    where: 'Android alpha',
    stack: ['React Native', 'TypeScript', 'FastAPI', 'WebSockets', 'PostgreSQL', 'Redis'],
    facts: ['25 people per room', '50 recent messages on reconnect', 'Automatic host handoff'],
    code: 'https://github.com/Jay-Parmar/PocketDisco/tree/87dd4f3b23acb92808b66ac250e6245cf946302a',
    page: {
      steps: [
        {
          id: 'join',
          name: 'Invite friends',
          text: 'Create a private room and share its invite code. Everyone can see who has joined, who is connected and who is ready.',
        },
        {
          id: 'listen',
          name: 'Chat and preview audio',
          text: 'Send messages in the room and try the demo track. Each listener controls playback on their own phone in this alpha.',
        },
        {
          id: 'recover',
          name: 'Pick up after a disconnect',
          text: 'Return to the app to see the current members and recent chat. If the host leaves the room, the person who joined next takes over.',
        },
      ],
      how: [
        'FastAPI saves each message in PostgreSQL before Redis broadcasts the update. A unique command ID keeps a retry from posting the same message twice.',
        'I gave each room update a revision number. After a WebSocket reconnect, the app can fetch the latest room state and ignore older updates that arrive late.',
        'I tested recovery with an Android phone and an emulator. The app caught up on chat sent while it was in the background and restored the host after Android stopped the app.',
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
