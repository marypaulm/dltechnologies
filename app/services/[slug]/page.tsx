import { notFound } from "next/navigation";
import { courses, projects } from "../../catalog";
import {
  Interior,
  Band,
  Tiles,
  Picture,
  Related,
  processSteps,
} from "../../interior";
const services = [
  {
    slug: "software",
    name: "Software engineering",
    title: "Software built around how you work.",
    lead: "Custom software, websites, mobile apps and integrations. We start with the people who use them and stay through deployment and maintenance.",
    heading: "Engineering for real business problems.",
    areas: [
      [
        "Custom software",
        "Internal tools and business systems built around your workflows.",
      ],
      [
        "Websites & web applications",
        "Accessible marketing sites and secure customer portals.",
      ],
      [
        "Mobile apps",
        "Cross-platform experiences for customers and field teams.",
      ],
      [
        "APIs & integrations",
        "Connect payments, orders and the systems you already rely on.",
      ],
      [
        "Cloud deployment",
        "Repeatable releases with monitoring and recovery plans.",
      ],
      [
        "Maintenance & support",
        "Security updates, fixes and improvements after launch.",
      ],
    ],
    steps: processSteps,
    process: "A five-stage engineering pipeline.",
  },
  {
    slug: "design",
    name: "Product design",
    title: "Design people can actually use.",
    lead: "Research, information architecture, wireframes, prototypes and design systems, tested with people before development.",
    heading: "From first insight to finished interface.",
    areas: [
      ["Discovery workshops", "Map the problem, constraints and goals."],
      [
        "User research",
        "Observe real tasks and interview the people doing them.",
      ],
      ["User journeys", "Identify decisions and points of friction."],
      ["Information architecture", "Organise content around user needs."],
      ["Wireframes", "Test structure and navigation early."],
      ["Prototypes", "Try key interactions before committing to code."],
      ["Interface design", "Refine type, colour and interaction states."],
      ["Design systems", "Document reusable components and tokens."],
    ],
    steps: [
      ["Understand", "Agree on goals and constraints."],
      ["Define", "Prioritise the user journeys."],
      ["Design", "Prototype and compare options."],
      ["Test", "Observe task completion and revise."],
      ["Hand over", "Share assets, specifications and flows."],
    ],
    process: "Five stages from question to handoff.",
    deliverables: [
      "A summary of research findings",
      "User flows and wireframes",
      "Responsive screens and interactive prototypes",
      "Reusable components and design tokens",
      "Accessibility and interaction notes",
    ],
  },
  {
    slug: "data",
    name: "Data & analytics",
    title: "Data you can trust, reports you can use.",
    lead: "Database design, SQL, data cleaning and Power BI dashboards that give your team a shared view of performance.",
    heading: "From raw data to confident decisions.",
    areas: [
      [
        "Database design",
        "Plan tables and relationships around your workflow.",
      ],
      ["Data modelling", "Define the measures and dimensions behind reports."],
      ["SQL development", "Write and optimise queries for everyday use."],
      ["Data cleaning", "Find duplicates, gaps and conflicting values."],
      ["Analysis", "Compare segments and test explanations."],
      ["Power BI dashboards", "Make the important numbers easy to explore."],
      ["Business intelligence", "Connect reporting to operational decisions."],
    ],
    steps: [
      ["Assess", "Review data sources and reporting needs."],
      ["Model", "Define keys and relationships."],
      ["Clean", "Verify inputs and transformations."],
      ["Visualise", "Build accessible reports."],
      ["Support", "Plan refreshes and handover."],
    ],
    process: "Five steps to reporting you can rely on.",
    deliverables: [
      "An audit of existing spreadsheets and databases",
      "Documented data model",
      "Automated validation checks",
      "Dashboards with agreed definitions",
      "Training for the team maintaining the reports",
    ],
  },
  {
    slug: "training",
    name: "Training",
    title: "Practical digital skills for modern teams.",
    lead: "Hands-on learning in Excel, SQL, Power BI and data analytics for individuals and organisations.",
    heading: "Training for people who work with data.",
    areas: [
      ["Individuals", "Build confidence through practical exercises."],
      ["Teams", "Learn together using examples from your own reporting."],
      ["Organisations", "Plan a programme for multiple departments."],
    ],
    steps: [
      ["Choose", "Find a subject and level."],
      ["Enquire", "Tell us about your team and schedule."],
      ["Reply", "Review the suggested format and dates."],
      ["Agree", "Confirm the sessions and materials."],
    ],
    process: "Four simple steps. No account needed.",
  },
];
export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));
async function service(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return services.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  return { title: (await service(params)).name + " | Delesoft Services" };
}
export default async function Detail({
  params,
}: PageProps<"/services/[slug]">) {
  const s = await service(params);
  return (
    <Interior
      path="/services"
      back="Services"
      title={s.title}
      lead={s.lead}
      topic={s.name}
      cta={
        s.slug === "training"
          ? "Ask about a course."
          : "Discuss your " + s.name.toLowerCase() + " needs."
      }
    >
      <Band title={s.heading}>
        <Tiles columns={s.areas.length > 6 ? 4 : 3} items={s.areas} />
      </Band>
      {s.slug === "training" && (
        <>
          <Band shade title="Four subjects, from first steps to advanced.">
            <div className="tile-grid cols-4">
              {courses.map((c) => (
                <a className="tile" key={c.slug} href={"/academy/" + c.slug}>
                  <h3>{c.title} ↗</h3>
                  <p>{c.summary}</p>
                </a>
              ))}
            </div>
          </Band>
          <Band title="Pick the level and format that suits you.">
            <div className="chips">
              {[
                "Beginner",
                "Intermediate",
                "Advanced",
                "Live workshop",
                "In-company",
                "Team cohort",
                "On-site",
              ].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </Band>
        </>
      )}
      <Band shade title={s.process}>
        <Tiles items={s.steps} columns={s.steps.length} />
      </Band>
      {s.slug === "software" && (
        <Band title="Technology we use where it fits.">
          <div className="chips">
            {[
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "Python",
              "PostgreSQL",
              "SQL Server",
              "REST",
              "Docker",
              "Azure",
              "AWS",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </Band>
      )}
      {s.deliverables && (
        <Band
          title={
            s.slug === "design"
              ? "Clear deliverables, ready to build from."
              : "What a data project looks like."
          }
        >
          <div className="feature equal">
            <div>
              <h3>What you receive</h3>
              <ul>
                {s.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Picture id={s.slug === "design" ? "design" : "data"} />
          </div>
        </Band>
      )}
      {s.slug !== "training" && (
        <Band
          title="Related work."
          shade
          sub="Selected client projects."
        >
          <Related
            path="/work"
            items={
              s.slug === "design"
                ? [projects[6], projects[2], projects[4]]
                : s.slug === "data"
                  ? [projects[5], projects[3], projects[0]]
                  : projects.slice(0, 3)
            }
          />
        </Band>
      )}
    </Interior>
  );
}
