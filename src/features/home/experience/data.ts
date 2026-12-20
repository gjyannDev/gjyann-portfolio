export const intro =
  "Building across full-stack web, mobile and AI, from internal business systems to an AI-powered CRM shipped on iOS and Android.";

export type Role = {
  title: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM"; omit for a current role. */
  end?: string;
  summary: string;
  skills: string[];
};

export type Company = {
  name: string;
  /** Short label for the timeline badge, e.g. "C1". */
  badge: string;
  type: string;
  location?: string;
  roles: Role[];
};

/** Newest first, both companies and roles. */
export const companies: Company[] = [
  {
    name: "Appquant Technologies Inc.",
    badge: "AQ",
    type: "Full-time",
    location: "Makati City, Philippines",
    roles: [
      {
        title: "Full-Stack Engineer",
        start: "2026-09",
        end: "2026-11",
        summary:
          "Contributed to Moonbreak, an AI-powered CRM with LLM chat, tool calling and automated AI calls, developing its mobile app and backend APIs for lead tracking and sales automation.\n\nTook ownership of the mobile app, architecting its structure, implementing Zustand state management and building AI chat interfaces in React Native, and managed Android and iOS release pipelines through Google Play Internal Testing and Apple TestFlight.",
        skills: [
          "React Native",
          "Expo",
          "Zustand",
          "RevenueCat",
          "AI Agents",
          "Langfuse",
          "LangChain",
          "LLM",
          "Stripe",
          "Next.js",
        ],
      },
    ],
  },
  {
    name: "Richtek Solutions Inc.",
    badge: "RS",
    type: "Full-time",
    location: "San Juan City, Philippines",
    roles: [
      {
        title: "Junior Full Stack Developer",
        start: "2026-06",
        end: "2026-08",
        summary:
          "Implemented Docker-based environments and CI/CD pipelines automating unit, integration, E2E and performance testing to reduce manual QA and prevent regressions.\n\nDeveloped full-stack features across multiple client systems spanning MySQL database design, Laravel APIs and Next.js interfaces with TanStack Query, and built SEO-optimized client websites with Payload CMS and WordPress using reusable content models.",
        skills: [
          "Laravel",
          "Next.js",
          "TanStack Query",
          "MySQL",
          "Docker",
          "CI/CD",
          "Payload CMS",
          "WordPress",
        ],
      },
    ],
  },
  {
    name: "JFE Techno Manila Inc.",
    badge: "JFE",
    type: "Internship",
    location: "Pasig City, Philippines",
    roles: [
      {
        title: "Software Engineer Intern",
        start: "2025-02",
        end: "2025-11",
        summary:
          "Contributed to the internal MBI system by implementing Vue.js interfaces and developing FastAPI backend services with PostgreSQL and SQLAlchemy to support core business workflows and data integration.\n\nParticipated in Agile development practices, including sprint planning, daily stand-ups, backlog refinement and technical discussions to coordinate feature delivery and resolve development issues.",
        skills: ["Vue.js", "FastAPI", "PostgreSQL", "SQLAlchemy", "Python"],
      },
    ],
  },
];

/* ---------- date helpers ---------- */

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parse(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
}

/** "2025-08" → "Aug 2025"; undefined → "Present". */
export function formatMonth(ym?: string) {
  if (!ym) return "Present";
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

function currentMonth(now: Date) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** Inclusive month count from start to end (or the current month). */
function monthsBetween(start: string, end: string | undefined, now: Date) {
  const a = parse(start);
  const b = parse(end ?? currentMonth(now));
  return (b.y - a.y) * 12 + (b.m - a.m) + 1;
}

/** Months worked across every role; gaps between roles don't count. */
export function totalExperienceMonths(now: Date) {
  return companies
    .flatMap((c) => c.roles)
    .reduce((sum, r) => sum + monthsBetween(r.start, r.end, now), 0);
}

/** Month count, LinkedIn-style: "4 mos", "1 yr 2 mos". */
export function formatMonths(total: number) {
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  const parts = [
    yrs && `${yrs} yr${yrs > 1 ? "s" : ""}`,
    mos && `${mos} mo${mos > 1 ? "s" : ""}`,
  ].filter(Boolean);
  return parts.join(" ") || "1 mo";
}

/** Inclusive duration of one role, e.g. "3 mos". */
export function formatDuration(
  start: string,
  end: string | undefined,
  now: Date,
) {
  return formatMonths(monthsBetween(start, end, now));
}

/** Span of all roles: oldest start → newest end (or present). */
export function companySpan(roles: Role[]) {
  const start = roles.map((r) => r.start).sort()[0];
  const end = roles.some((r) => !r.end)
    ? undefined
    : roles
        .map((r) => r.end!)
        .sort()
        .at(-1);
  return { start, end };
}
