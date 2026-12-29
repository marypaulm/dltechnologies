export const art = {
  lanteMobile: "/clients/lante-mobile.jpg",
  nilipeMobile: "/clients/nilipe-mobile.jpg",
  lockedMobile: "/clients/locked-mobile.jpg",
  studio: "/editorial/studio.webp",
  tablet: "/editorial/tablet.webp",
  city: "/editorial/city.webp",
  design: "/services/design.webp",
  data: "/services/data.webp",
  software: "/services/software.webp",
  training: "/services/training.webp",
  lante: "/clients/lante.jpg",
  nilipe: "/clients/nilipe.jpg",
  locked: "/clients/locked.jpg",
};
export type Art = keyof typeof art;
export type Entry = {
  slug: string;
  title: string;
  category: string;
  image: Art;
  summary: string;
  headline: string;
};
export type Study = Entry & {
  client: string;
  services: string;
  technology?: string;
  timeline?: string;
  outcome: string;
  challenge: string;
  solution: string;
  role: string;
  url?: string;
};
export const projects: Study[] = [
  {
    slug: "lante",
    client: "Lante · Property management",
    services: "Web design · Software Engineering",
    title: "Lante",
    category: "Web apps",
    image: "lante",
    technology: "React",
    timeline: "2 days ",
    summary:
      "Property listings, digital leases and day-to-day management for landlords and tenants.",
    headline: "From the first listing to the signed lease.",
    challenge:
      "A property search and the paperwork that follows often take place in separate channels.",
    solution:
      "Bring listings, digital leases and property information into one rental experience.",
    role: "Web design and engineering for the Lante website.",
    outcome: "A shared starting point for landlords and tenants",
    url: "https://lante-homepage.vercel.app/",
  },
  {
    slug: "nilipe",
    client: "Nilipe · Payments",
    services: "Website design · Frontend development",
    title: "Nilipe",
    category: "Web apps",
    image: "nilipe",
    technology: "Next js · Supabase · PostgreSQL ",
    timeline: "1 month",
    summary:
      "Request a payment with a link or QR code that customers can open on their phone.",
    headline: "A shorter path from request to payment.",
    challenge:
      "A customer needs a simple way to respond to a payment request without installing an app.",
    solution:
      "The seller shares a link or QR code. The customer opens it to see the requested amount and payment options.",
    role: "Website design and frontend development for the payment experience.",
    outcome: "A payment request that travels as a link",
    url: "https://nilipe-web.vercel.app/",
  },
  {
    slug: "beautifully-locked",
    client: "Beautifully Locked · Hair salon",
    services: "Multilingual website design · Development",
    title: "Beautifully Locked",
    category: "Websites",
    image: "locked",
    technology: "Next js · Supabase · PostgreSQL · Mollie ",
    timeline: "1 month",
    summary:
      "A multilingual salon website with a gallery, service information and appointment booking.",
    headline: "From choosing a style to reserving a time.",
    challenge:
      "Clients need to understand the differences between loc treatments before booking.",
    solution:
      "Place service descriptions alongside a visual gallery and direct links to booking in three languages.",
    role: "Multilingual website design and development.",
    outcome: "A direct route from gallery to booking",
    url: "https://beautifully-locked.vercel.app/fr",
  },
  {
    slug: "routewise",
    client: "Regional logistics company (anonymised)",
    services: "Software Engineering · UX/UI design",
    technology: "React · Node.js · PostgreSQL · REST APIs",
    timeline: "5 months",
    title: "RouteWise Fleet Platform",
    category: "Web apps",
    image: "studio",
    summary:
      "A fleet platform that gives logistics teams a shared view of every delivery.",
    headline: "One shared view of every delivery.",
    challenge:
      "Dispatchers track deliveries across spreadsheets and phone calls. They discover delays too late to notify customers.",
    solution:
      "Combine delivery status, automated alerts and an API connecting vehicle and order systems.",
    role: "Product discovery, UX design, API integration, deployment and handover.",
    outcome: "One shared dispatch view",
  },
  {
    slug: "pocket-pantry",
    client: "Small food retail group (anonymised)",
    services: "Software Engineering · UX/UI design",
    technology: "React Native · TypeScript · SQLite",
    timeline: "4 months",
    title: "Pocket Pantry",
    category: "Mobile",
    image: "tablet",
    summary:
      "An offline-friendly mobile app for small shops managing stock and pre-orders.",
    headline: "Stock and pre-orders in a pocket.",
    challenge:
      "Staff need to take orders at the counter even when connectivity drops.",
    solution:
      "Save changes on the device and synchronise them with the stock ledger when the connection returns.",
    role: "Mobile workflows, local storage, synchronisation and interface design.",
    outcome: "Stock updates during outages",
  },
  {
    slug: "careledger",
    client: "Regional clinic group (anonymised)",
    services: "Data & Analytics",
    technology: "SQL Server · Power Query · Power BI",
    timeline: "3 months",
    title: "CareLedger Insights",
    category: "Data",
    image: "city",
    summary:
      "A SQL data warehouse and Power BI reports that consolidate scattered spreadsheets.",
    headline: "One trusted weekly report.",
    challenge:
      "Teams use different definitions and date ranges for the same indicators.",
    solution:
      "Document the rules, import data into one model and validate each refresh against source totals.",
    role: "SQL modelling, data checks and Power BI dashboards.",
    outcome: "One definition for every shared measure",
  },
  {
    slug: "atlas",
    client: "Software product team (anonymised)",
    services: "UX/UI & Product Design",
    technology: "Figma · Design tokens · React",
    timeline: "6 months",
    title: "Atlas Design System",
    category: "UX/UI",
    image: "tablet",
    summary:
      "Accessible components and shared design tokens for a family of brands.",
    headline: "One component set, many brands.",
    challenge:
      "Separate product teams maintain inconsistent controls and interaction patterns.",
    solution:
      "Pair a shared component library with brand-specific colour, spacing and typography tokens.",
    role: "Component audits, design tokens, prototypes and engineering guidance.",
    outcome: "A consistent component library",
  },
  {
    slug: "harbor-pine",
    client: "Independent design studio (anonymised)",
    services: "UX/UI design · Website build",
    technology: "WordPress · Custom theme · SEO",
    timeline: "8 weeks",
    title: "Harbor & Pine Studio",
    category: "Websites",
    image: "studio",
    summary:
      "A studio website with structured content and an accessible editing experience.",
    headline: "A site the team can update itself.",
    challenge: "Even small editorial changes require a developer.",
    solution:
      "Give editors reusable content blocks, image guidance and a preview before publishing.",
    role: "Content architecture, frontend development and editorial training.",
    outcome: "An independent publishing workflow",
  },
];

export type Venture = Entry & {
  status: string;
  audience: string;
  features: string[][];
};
export const ventures: Venture[] = [
  {
    slug: "learntrack",
    title: "LearnTrack",
    category: "Training",
    image: "design",
    status: "Pilot",
    audience: "Academy coordinators and trainers",
    summary:
      "A lightweight tool for managing training enquiries, schedules and attendance.",
    headline: "Training enquiries, schedules and attendance together.",
    features: [
      ["Enquiry inbox", "Capture requests from learners and teams."],
      ["Cohort schedules", "Plan dates, rooms and facilitators."],
      ["Attendance", "Record participation per session."],
      ["Reminders", "Prepare reminders for participants."],
      ["Course catalogue", "Organise courses by topic and level."],
      ["Reports", "Track attendance and available places."],
    ],
  },
  {
    slug: "opsdesk",
    title: "OpsDesk",
    category: "Operations",
    image: "software",
    status: "Live",
    audience: "Operations and support teams",
    summary:
      "An internal operations tool for tracking tasks, requests and handovers across teams.",
    headline: "Operations, requests and handovers in one place.",
    features: [
      ["Task boards", "Plan and prioritise the next shift."],
      ["Request intake", "Send incoming work to the right owner."],
      ["Handover notes", "Pass context between shifts."],
      ["Workload view", "Spot queues and capacity gaps."],
      ["Notifications", "Follow deadlines and changes."],
      ["Audit trail", "Review decisions and ownership."],
    ],
  },
  {
    slug: "datapulse",
    title: "DataPulse",
    category: "Analytics",
    image: "data",
    status: "In development",
    audience: "Business analysts and team leads",
    summary:
      "An analytics workspace that turns raw business data into simple, shareable dashboards.",
    headline: "From raw data to shareable dashboards.",
    features: [
      ["Data connectors", "Bring spreadsheets and database tables together."],
      ["Dashboard builder", "Start with chart templates."],
      ["Shareable reports", "Send a view to the team."],
      ["Scheduled refresh", "Keep figures current."],
      ["Role-based access", "Choose who can see each report."],
      ["Data quality checks", "Flag unusual and duplicate values."],
    ],
  },
  {
    slug: "nilipe",
    title: "Nilipe",
    category: "Payments",
    image: "nilipe",
    status: "Concept",
    audience: "Sellers and customers",
    summary:
      "Create a payment request, share a link or QR code and track the payment through to receipt.",
    headline: "A simpler way to get paid.",
    features: [],
  },
];

export type Course = Entry & {
  level: string;
  format: string;
  weeks: number;
  topics: string[];
  audience: string;
  requires: string;
  skills: string[];
};
export const courses: Course[] = [
  {
    slug: "excel",
    title: "Microsoft Excel",
    category: "Spreadsheet skills",
    image: "software",
    headline: "Spreadsheets that stay tidy.",
    summary:
      "Structured spreadsheets, modern lookups, pivot analysis and repeatable reporting.",
    level: "Beginner to advanced",
    format: "Live workshop or in-company",
    weeks: 8,
    topics: [
      "Clean workbook architecture",
      "XLOOKUP and dynamic arrays",
      "Pivot tables and validation",
    ],
    audience: "Office, finance and operations teams",
    requires: "Basic computer skills and access to Excel.",
    skills: [
      "Structure data in reusable tables",
      "Build lookups with clear error handling",
      "Summarise transactions using pivot tables",
      "Validate entries to prevent mistakes",
      "Automate a monthly reporting workbook",
    ],
  },
  {
    slug: "sql",
    title: "SQL & Relational Data",
    category: "Relational data",
    image: "design",
    headline: "Ask better questions of your data.",
    summary:
      "Query, join, aggregate and model business data in relational databases.",
    level: "Foundations to applied",
    format: "Hands-on technical labs",
    weeks: 12,
    topics: [
      "SELECT, JOIN and CTE patterns",
      "Window functions",
      "Schema and query hygiene",
    ],
    audience: "Analysts, junior developers and reporting teams",
    requires: "Comfort working with tables. No prior SQL needed.",
    skills: [
      "Write SELECT queries with filters",
      "Join tables without duplicating totals",
      "Use window functions for trends",
      "Design tables with useful keys",
      "Refactor queries for readability",
    ],
  },
  {
    slug: "power-bi",
    title: "Power BI Reporting",
    category: "Reporting",
    image: "training",
    headline: "Build reports people trust.",
    summary:
      "Turn raw extracts into clear data models, DAX measures and accessible dashboards.",
    level: "Intermediate",
    format: "Guided cohort or on-site",
    weeks: 3,
    topics: [
      "Power Query transformations",
      "Data modelling and DAX",
      "Visual hierarchy",
    ],
    audience: "Analysts and operations staff responsible for reporting",
    requires: "Experience with spreadsheets and access to Power BI Desktop.",
    skills: [
      "Prepare source tables in Power Query",
      "Build a clean star schema",
      "Write and verify DAX measures",
      "Design accessible dashboards",
      "Publish and share reports safely",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    category: "End-to-end track",
    image: "data",
    headline: "From question to decision.",
    summary:
      "Frame business questions, clean operational datasets, validate findings and communicate decisions.",
    level: "End-to-end track",
    format: "Structured team programme",
    weeks: 10,
    topics: [
      "Problem scoping and metrics",
      "Exploratory analysis",
      "Decision storytelling",
    ],
    audience: "Managers and aspiring business analysts",
    requires: "Comfort with basic spreadsheet calculations.",
    skills: [
      "Turn a business question into a metric",
      "Clean and document operational data",
      "Explore patterns and test assumptions",
      "Choose charts for each audience",
      "Present a clear decision and its limits",
    ],
  },
];

export function studyImages(p: Study): Art[] {
  if (p.image === "lante") return ["lante", "lanteMobile"];
  if (p.image === "nilipe") return ["nilipe", "nilipeMobile"];
  if (p.image === "locked") return ["locked", "lockedMobile"];
  return [
    p.image,
    ...(["studio", "tablet", "city"] as const).filter((id) => id !== p.image),
  ];
}
