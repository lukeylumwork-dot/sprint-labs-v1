// Content for the /work page.
//
// Clients are deliberately anonymised: describe who they are, never name them.
// Product names stay; client names, client domains and outbound links do not.
//
// IMPORTANT: this page is live. Impact figures, build times and targets were
// removed on 26 December 2026 because they were unconfirmed estimates. Only add
// `metrics` to a project once each number is confirmed with the client.

export type Status = "Live" | "In development" | "Prototype";
export type Device = "browser" | "tablet" | "phone";

export type Metric = {
  /** Numeric value animated with a count-up. Omit and use `display` for non-numeric values. */
  value?: number;
  display?: string;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Project = {
  id: string;
  name: string;
  client: string;
  kind: string;
  status: Status;
  device: Device;
  headline: string;
  summary: string;
  before: { title: string; tools: string[]; pains: string[] };
  after: { title: string; wins: string[] };
  built: string[];
  phases: string[];
  /** Confirmed results only. Leave out until there are real numbers. */
  metrics?: Metric[];
  stack: string[];
};

export type Client = { id: string; label: string; who: string; about: string; projects: Project[] };

export const CLIENTS: Client[] = [
  {
    id: "agency",
    label: "Client 01",
    who: "A top football agency",
    about:
      "A leading agency specialising in professional goalkeepers: representation, player mentoring and scouting. Five products, one team, everything running off the same data.",
    projects: [
      {
        id: "mentor-hub",
        name: "Mentor Hub",
        client: "Football agency",
        kind: "Operations platform",
        status: "Live",
        device: "browser",
        headline: "The whole mentor team, finally on one screen.",
        summary:
          "A production platform for the agency's mentor team. Every goalkeeper, every match report, every check-in and every duty-of-care flag, in one place with the right access for mentors, managers and admins. Live since August 2026.",
        before: {
          title: "Before",
          tools: [
            "WhatsApp groups",
            "Match reports in Word",
            "Duty-of-care spreadsheet",
            "Personal notebooks",
            "Email chains",
            "Shared drive folders",
          ],
          pains: [
            "No single view of a goalkeeper's season",
            "Reports emailed around and lost",
            "Welfare checks easy to miss",
          ],
        },
        after: {
          title: "After",
          wins: [
            "One roster with every goalkeeper's full history",
            "Match reports scored on the agency's seven pillars",
            "Duty-of-care status visible at a glance",
            "Calendar, media library and bulletin boards built in",
            "Role-based access for mentors, managers and admins",
          ],
        },
        built: [
          "Ran discovery sessions with mentors and management",
          "Turned the seven-pillar framework into a scoring model",
          "Clickable prototype, iterated with the team",
          "Built, migrated the roster and trained the mentors",
        ],
        phases: ["Discover", "Prototype", "Build", "Launch"],
        stack: ["React", "TanStack Start", "Supabase", "Vercel"],
      },
      {
        id: "scouting-hub",
        name: "Scouting Hub",
        client: "Football agency",
        kind: "Scouting intelligence",
        status: "Live",
        device: "browser",
        headline: "What one scout learns, every scout can build on.",
        summary:
          "A goalkeeper scouting and recruitment platform. Profiles, assessments and match reports live in one shared intelligence database, so knowledge stops walking out of the door with whoever watched the game.",
        before: {
          title: "Before",
          tools: [
            "Scouts' own laptops",
            "Notes apps",
            "Spreadsheet shortlists",
            "Video links in DMs",
            "Phone calls",
          ],
          pains: [
            "The same goalkeeper scouted twice",
            "Knowledge lost when a scout moved on",
            "Shortlists out of date the day they were sent",
          ],
        },
        after: {
          title: "After",
          wins: [
            "One shared database of goalkeeper profiles",
            "Structured assessments everyone scores the same way",
            "Match reports linked to every profile",
            "Search and filter a shortlist in seconds",
          ],
        },
        built: [
          "Mapped how the scouts actually assess a goalkeeper",
          "Designed one assessment format for the whole team",
          "Built search, shortlists and profile history",
          "Imported existing notes so nothing started from zero",
        ],
        phases: ["Discover", "Prototype", "Build", "Launch"],
        stack: ["React", "TanStack Start", "Supabase"],
      },
      {
        id: "agency-finance",
        name: "Agency Finance",
        client: "Football agency",
        kind: "Finance dashboard",
        status: "In development",
        device: "browser",
        headline: "The agency's finances, readable at a glance.",
        summary:
          "A finance app for the leadership team: income, commissions and cash flow in one live view. It started as a prototype and is now being built for production.",
        before: {
          title: "Before",
          tools: ["Accountant spreadsheets", "Bank exports", "Invoice PDFs", "Quarterly reports"],
          pains: ["Only a clear picture once a quarter", "Commissions tracked by hand"],
        },
        after: {
          title: "After",
          wins: [
            "Live revenue and cash-flow view",
            "Commission tracking per player and contract",
            "Leadership answers in one click, not one meeting",
          ],
        },
        built: [
          "Prototype built from real (anonymised) figures",
          "Validated the dashboards with leadership",
          "Now in production development",
        ],
        phases: ["Discover", "Prototype", "Build"],
        stack: ["React", "TanStack Start", "Supabase"],
      },
      {
        id: "recruitment-crm",
        name: "Recruitment CRM",
        client: "Football agency",
        kind: "Mobile and iPad app",
        status: "In development",
        device: "tablet",
        headline: "Outfield recruitment, organised pitch-side.",
        summary:
          "A recruitment app built for phone and iPad, so scouts can log a player, a club contact or a match report from the stand instead of typing it up later.",
        before: {
          title: "Before",
          tools: ["Phone contacts", "Notes app", "Spreadsheet trackers", "Paper match notes"],
          pains: [
            "Reports typed up hours after the game",
            "Club contacts stuck on one person's phone",
          ],
        },
        after: {
          title: "After",
          wins: [
            "Player profiles and contact tracking in one app",
            "Club contacts shared across the team",
            "Match reports filed on the iPad, at the game",
          ],
        },
        built: [
          "Designed touch-first for phone and iPad",
          "Built a fast, offline-friendly report flow",
          "Now rolling out to the recruitment team",
        ],
        phases: ["Discover", "Prototype", "Build"],
        stack: ["Next.js", "Vercel"],
      },
      {
        id: "gk-icon",
        name: "GK Icon",
        client: "Football agency",
        kind: "Consumer mobile app",
        status: "Prototype",
        device: "phone",
        headline: "Elite goalkeeper coaching, in a teenager's pocket.",
        summary:
          "A mobile app concept for aspiring goalkeepers: learning content from the pros, coach feedback on their own clips, and live group sessions.",
        before: {
          title: "Before",
          tools: ["In-person sessions only", "Clips sent over DMs", "YouTube drills"],
          pains: ["Coaching limited by geography", "Feedback scattered and slow"],
        },
        after: {
          title: "After",
          wins: [
            "Structured lessons from professional goalkeepers",
            "Upload a clip, get coach feedback in the app",
            "Live group sessions from anywhere",
          ],
        },
        built: [
          "Shaped the concept with the agency's coaches",
          "Designed and built a working mobile prototype",
          "Ready to test with aspiring GKs",
        ],
        phases: ["Discover", "Prototype"],
        stack: ["React Native", "Expo"],
      },
    ],
  },
  {
    id: "creator",
    label: "Client 02",
    who: "An entrepreneur and creator",
    about:
      "A founder with a video series for founders and a debate podcast. Two shows, two owned homes online, both live.",
    projects: [
      {
        id: "founders-way",
        name: "The Founders' Way",
        client: "Founder and creator",
        kind: "Video portal",
        status: "Live",
        device: "browser",
        headline: "A video series for founders, on a home of its own.",
        summary:
          "An editorial video portal for founders and founding teams. Featured and latest episodes lead the homepage, with a gated Academy planned next.",
        before: {
          title: "Before",
          tools: ["YouTube only", "Social clips", "Link-in-bio page", "No email list"],
          pains: [
            "No owned audience",
            "Episodes buried in an algorithm",
            "Nowhere to sell an Academy",
          ],
        },
        after: {
          title: "After",
          wins: [
            "An editorial home for every episode",
            "Featured and latest episodes up front",
            "Built ready for a gated Academy",
          ],
        },
        built: [
          "Defined the editorial look with the founder",
          "Designed the episode and series structure",
          "Built, launched and handed over a simple CMS flow",
        ],
        phases: ["Discover", "Design", "Build", "Launch"],
        stack: ["React", "TanStack Start", "Supabase"],
      },
      {
        id: "sandalwood-sage",
        name: "Sandalwood & Sage",
        client: "Founder and creator",
        kind: "Podcast site",
        status: "Live",
        device: "browser",
        headline: "A podcast built on evidence, not opinion. Now with a proper home.",
        summary:
          "The site for a podcast of short, structured debates. Each episode takes one question and looks at it from two perspectives in around fifteen minutes.",
        before: {
          title: "Before",
          tools: ["Podcast apps only", "No website", "Show notes in descriptions"],
          pains: ["Nowhere to point new listeners", "The format was hard to explain"],
        },
        after: {
          title: "After",
          wins: [
            "A site that explains the format in seconds",
            "Every debate laid out as two clear sides",
            "One link for every show and platform",
          ],
        },
        built: [
          "Designed a visual system around 'two sides'",
          "Built a fast, lightweight episode site",
        ],
        phases: ["Design", "Build", "Launch"],
        stack: ["React", "Vite", "Vercel"],
      },
    ],
  },
];

export const ALL_PROJECTS = CLIENTS.flatMap((c) =>
  c.projects.map((p) => ({ ...p, clientWho: c.who })),
);

const count = (...statuses: Status[]) =>
  ALL_PROJECTS.filter((p) => statuses.includes(p.status)).length;

// Counted from the projects above, so these can never drift from the page.
export const HERO_STATS: Metric[] = [
  { value: ALL_PROJECTS.length, label: "Products" },
  { value: count("Live"), label: "Live in production today" },
  { value: count("In development", "Prototype"), label: "In development or prototype" },
];
