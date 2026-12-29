import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  CodeXml,
  GraduationCap,
  PenTool,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "../site-shell";
import { ServicesMotion } from "./motion";
import "./services.css";

export const metadata: Metadata = {
  title: "Services | Delesoft Technologies",
  description:
    "Explore software engineering, product design, data analytics and practical training from one Netherlands-based team.",
};

const capabilities = [
  {
    id: "software",
    title: "Software Engineering",
    icon: CodeXml,
    lead: "The systems your business actually runs on-built to be maintained, not just delivered.",
    description:
      "We build customer portals, internal tools, APIs and mobile apps. Every engagement starts with how your processes work today, so the software fits the business instead of the other way round.",
    items: [
      "Web platforms & customer portals",
      "Internal tools & admin systems",
      "APIs & system integrations",
      "Mobile applications",
      "Cloud, hosting & deployments",
      "Technical leadership & reviews",
    ],
    enquiry: "Software engineering",
    label: "software",
  },
  {
    id: "design",
    title: "UX/UI & Product Design",
    icon: PenTool,
    lead: "Interfaces people can use without a manual.",
    description:
      "We research how people work, organise information and design interfaces around real tasks. You get the components and guidelines to keep your product consistent as it grows.",
    items: [
      "Product discovery & user research",
      "User flows & wireframes",
      "Interface & interaction design",
      "Design systems & component libraries",
      "Prototyping & usability testing",
      "Design-to-development handover",
    ],
    enquiry: "Product design",
    label: "UX/UI",
  },
  {
    id: "data",
    title: "Data & Analytics",
    icon: ChartColumn,
    lead: "Reporting your team trusts, based on definitions everyone agrees on.",
    description:
      "We connect scattered operational data into one model, then build the pipelines and dashboards on top of it. Your teams can trace each figure to its source and work from the same numbers.",
    items: [
      "Data modelling & KPI definition",
      "Pipelines & source integration",
      "Power BI & dashboard design",
      "SQL reporting layers",
      "Data quality checks",
      "Ongoing analytics support",
    ],
    enquiry: "Data & analytics",
    label: "data",
  },
  {
    id: "training",
    title: "Digital Skills & Training",
    icon: GraduationCap,
    lead: "Hands-on training with your own data.",
    description:
      "Practical Excel, SQL, Power BI and analytics training for teams who need to own their reporting. We use examples from your work and start at your team’s current skill level.",
    items: [
      "Excel for analysts",
      "SQL fundamentals",
      "Power BI reporting",
      "Data analytics essentials",
      "Team workshops",
      "Custom curriculum design",
    ],
    enquiry: "Training",
    label: "training",
  },
];

export default function Services() {
  return (
    <main id="top" className="services-page">
      <SiteHeader current="/services" />
      <ServicesMotion />
      <div className="services-intro">
        <svg
          className="constellation"
          viewBox="0 0 1440 380"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            id="threads"
            d="M-50 260 44 315 199 290 288 354 M320 112 461 82 527 2 535 90 461 82 431 296 M680 202 766 314 819 262 878 157 912 160 944 195 938 262 878 157 944 195 M1168 276 1257 330 1364 292 1490 318"
          />
          <use href="#threads" className="trace" />
          {[
            [44, 315],
            [288, 354],
            [461, 82],
            [527, 2],
            [535, 90],
            [431, 296],
            [766, 314],
            [819, 262],
            [878, 157],
            [912, 160],
            [944, 195],
            [938, 262],
            [1168, 276],
            [1257, 330],
            [1364, 292],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={(x % 3) + 1} />
          ))}
        </svg>
        <div className="service-width">
          <h1>Four capabilities, one accountable team.</h1>
          <p>
            We start by understanding how your business actually works, then
            design and build around it. Software engineering leads. Design, data
            and training sit right beside it.
          </p>
        </div>
      </div>
      {capabilities.map(
        (
          { id, title, icon: Icon, lead, description, items, enquiry, label },
          i,
        ) => (
          <section
            id={id}
            className="capability"
            key={id}
            aria-labelledby={id + "-title"}
          >
            <div className="service-width">
              <div className="capability-copy">
                <div className="service-index micro">
                  <Icon aria-hidden="true" /> 0{i + 1} / 04
                </div>
                <h2 id={id + "-title"}>{title}</h2>
                <p className="service-lead">{lead}</p>
                <p>{description}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="actions">
                  <a
                    className="btn"
                    href={"/contact?topic=" + encodeURIComponent(enquiry)}
                  >
                    Enquire about {label} <ArrowUpRight />
                  </a>
                  <a href={"/services/" + id} className="details-link">
                    Explore service →
                  </a>
                </div>
              </div>
              <div className="capability-image">
                <Image
                  src={"/services/" + id + ".webp"}
                  alt=""
                  width={574}
                  height={436}
                  sizes="(max-width: 850px) 90vw, 580px"
                  loading={i === 0 ? "eager" : "lazy"}
                  quality={75}
                />
              </div>
            </div>
          </section>
        ),
      )}
      <section className="services-end">
        <h2>Let’s build what’s next.</h2>
        <p>
          Tell us about the platform, product or data problem you’re working on,
          or the skills your team needs. We’ll come back with a clear scope, a
          realistic timeline and the people behind it.
        </p>
        <div className="actions">
          <Link className="btn primary" href="/contact">
            Start a project <ArrowUpRight />
          </Link>
          <Link className="btn" href="/work">
            See our work <ArrowRight />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
