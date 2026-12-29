import { courses, ventures } from "./catalog";
import { ProductCarousel } from "./product-carousel";
import Link from "next/link";
import { Enquiry } from "./enquiry";
import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  ChartColumn,
  Check,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Users,
  Bell,
  Search,
} from "lucide-react";
import { SiteHeader, SiteFooter, email } from "./site-shell";
import { Motion, Systems } from "./interactive";

const projects = [
  [
    "locked",
    "Beautifully Locked",
    "Studio booking",
    "Visitors can explore loc styles, compare treatments and reserve a studio appointment in French, Dutch or English.",
    "https://www.beautifullylocked.com/en",
  ],
  [
    "nilipe",
    "Nilipe",
    "Payments",
    "A seller creates a payment link or QR code. Their customer can pay without installing an app.",
    "https://www.nilipepay.com/",
  ],
  [
    "lante",
    "Lante",
    "Property management",
    "From the first listing to a signed lease, Lante brings landlords and tenants into one shared workspace.",
    "https://lante-homepage.vercel.app/",
  ],
];

const steps = [
  [
    "Discover",
    "Map workflows, constraints and measures of success.",
    "Scope brief and architecture notes",
  ],
  [
    "Design",
    "Test key flows, model the data and design accessible interfaces.",
    "Interactive prototypes and data schema",
  ],
  [
    "Build",
    "Review working features across the interface, APIs and database in short cycles.",
    "Production code",
  ],
  [
    "Test",
    "Check functionality, accessibility, contrast and performance under load.",
    "Automated checks and QA report",
  ],
  [
    "Deploy",
    "Launch, monitor the release and train the team.",
    "Live system and handover guide",
  ],
];

function DeliverySignals() {
  return (
    <div className="mt-20">
      <h2>Structured systems, transparent signals.</h2>
      <div className="roadmap">
        {[
          [4, "Connected service systems", "Led by software engineering"],
          [steps.length, "Build pipeline stages", "Discover to deploy"],
          [
            new Set(ventures.map((v) => v.status)).size,
            "Product lifecycle stages",
            "Concept to live",
          ],
          [
            courses.length,
            "Academy training tracks",
            "Excel, SQL, Power BI and analytics",
          ],
        ].map(([value, label, detail]) => (
          <article key={label}>
            <strong className="text-4xl font-display">
              {String(value).padStart(2, "0")}
            </strong>
            <h3>{label}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <article>
          <h3>Delivery velocity</h3>
          <p className="text-sm">
            Sample story points per sprint · Planned and completed
          </p>
          <svg
            className="mt-5 w-full"
            viewBox="0 0 360 145"
            role="img"
            aria-label="Planned points by sprint: 8, 14, 18, 23, 27. Completed: 6, 10, 14, 19, 24."
          >
            {[20, 55, 90, 120].map((y) => (
              <path key={y} d={`M20 ${y}H340`} stroke="var(--color-border)" />
            ))}
            {[
              [8, 14, 18, 23, 27],
              [6, 10, 14, 19, 24],
            ].map((values, i) => (
              <polyline
                key={i}
                points={values
                  .map((n, j) => `${20 + j * 80},${120 - n * 4}`)
                  .join(" ")}
                fill="none"
                stroke={i ? "var(--color-accent)" : "#477cff"}
                strokeWidth="2.5"
                strokeDasharray={i ? undefined : "5 4"}
              />
            ))}
            {[1, 2, 3, 4, 5].map((n) => (
              <text
                key={n}
                x={20 + (n - 1) * 80}
                y="139"
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
              >
                Sprint {n}
              </text>
            ))}
          </svg>
          <small>┄ Planned　━ Completed</small>
        </article>
        <article>
          <h3>Effort by discipline (sample)</h3>
          {[
            "Software engineering",
            "UX/UI & product design",
            "Data & analytics",
            "Training & handover",
          ].map((name, i) => {
            const share = [46, 22, 18, 14][i];
            return (
              <div key={name} className="mt-4 text-sm">
                <div className="flex justify-between">
                  {name}
                  <span>{share}%</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-brand to-accent"
                    style={{ width: share + "%" }}
                  />
                </div>
              </div>
            );
          })}
        </article>
      </div>
    </div>
  );
}
const concepts = [
  [
    "Workflow automation",
    "Connect routine tasks across the tools your team uses.",
    Braces,
  ],
  [
    "Business analytics",
    "Bring scattered metrics into a single reporting view.",
    ChartColumn,
  ],
  ["Data integration", "Keep records in sync across business systems.", Layers],
] as const;
function Dashboard() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="orbit" />
      <div className="dash">
        <div className="browser">
          ● ● ● <span>workspace.delesoft / overview</span>
          <Search />
          <Bell /> <b>D</b>
        </div>
        <aside>
          <strong>
            <ChartColumn /> workspace
          </strong>
          <small>WORKSPACE</small>
          <b>
            <LayoutDashboard /> Overview
          </b>
          <span>
            <ChartColumn /> Analytics
          </span>
          <span>
            <Users /> Customers
          </span>
        </aside>
        <div className="report">
          <small>Workspace / Overview</small>
          <h3>Your business, at a glance</h3>Clarity for your next move.
          <div className="metrics">
            {[
              ["Total revenue", "€24,680", "+12.8%"],
              ["Active projects", "24", "+4 this month"],
              ["Customer growth", "18.6%", "+6.2%"],
            ].map(([label, value, delta]) => (
              <div key={label}>
                {label}
                <strong>{value}</strong>
                <em>{delta} ↗</em>
              </div>
            ))}
          </div>
          <div className="chart">
            <strong>Revenue overview</strong>
            <svg viewBox="0 0 400 100">
              <defs>
                <linearGradient id="area" x2="0" y2="1">
                  <stop stopColor="#165cff" stopOpacity=".22" />
                  <stop offset="1" stopColor="#165cff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                id="trend"
                d="M0 84 Q30 78 50 55 T94 60 T145 47 T191 40 C235 57 226 29 276 40 S318 7 349 18 S371 8 400 5"
                stroke="#215bff"
                strokeWidth="2.5"
                fill="none"
              />
              <path
                d="M0 84 Q30 78 50 55 T94 60 T145 47 T191 40 C235 57 226 29 276 40 S318 7 349 18 S371 8 400 5 V100 H0Z"
                fill="url(#area)"
              />
            </svg>
            Jan　　　　　　　 Feb　　　　　　　 Mar　　　　　　　
            Apr　　　　　　　 May　　　　　　　 Jun
          </div>
        </div>
      </div>
      <div className="snippet">
        <div>〈/〉　Built for your business　　　　 •••</div>
        <pre>
          <span>
            <i>const</i> future = <b>await</b>
          </span>
          <span>
            {"  "}delesoft.<em>build</em>({"{"}
          </span>
          <span>
            {"    "}idea: <em>&quot;yours&quot;</em>,
          </span>
          <span>
            {"    "}possibilities: <b>Infinity</b>
          </span>
          <span>{"  });"}</span>
        </pre>
        <em>
          <span className="running">●　Building your workspace…</span>
          <span className="ready">●　✓　Ready for what’s next</span>
        </em>
      </div>
      <div className="toast">
        <Check />
        <span>
          Thoughtfully designed.<strong>Expertly engineered.</strong>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="home-page">
      <SiteHeader />
      <div className="hero night">
        <svg
          className="network"
          viewBox="0 0 1440 950"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            id="circuit"
            d="M-30 815L15 800 210 510 548 756 653 425 879 550 870 884 1125 699 1395 832 1490 758M15 800L250 970 548 756 870 884M1125 699L1250 285 1480 465"
          />
          <use href="#circuit" className="signal" />
          {[
            [15, 800],
            [210, 510],
            [548, 756],
            [653, 425],
            [870, 884],
            [1395, 832],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" />
          ))}
        </svg>
        <div className="wrap intro">
          <div className="copy">
            <div className="kicker micro">Delesoft Technologies</div>
            <h1>
              {[
                "Engineering",
                "software that",
                "moves businesses",
                "forward.",
              ].map((line) => (
                <span key={line}>
                  <span>{line}</span>
                </span>
              ))}
            </h1>
            <p>
              We build web platforms, internal tools and data systems. Our
              Netherlands-based team brings engineering, design and training
              together from the first conversation.
            </p>
            <div className="actions">
              <Link className="btn primary" href="/contact">
                Start a project
              </Link>

              <Link className="btn" href="/work">
                See selected work <ArrowDownRight />
              </Link>
            </div>
            <div className="specialties micro">
              {[
                "Software engineering",
                "UX/UI & design",
                "Data & analytics",
                "Digital skills",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <small>
              <ArrowUpRight /> Based in the Netherlands. Building beyond
              borders.
            </small>
          </div>
          <Dashboard />
        </div>
        <div className="wrap discover">
          <Motion />
          <a href="#services">
            Discover what we do <ArrowDown />
          </a>
        </div>
      </div>
      <div className="wrap clients">
        <p>
          Built on collaboration.
          <br />
          <strong>Ready for your ambition.</strong>
        </p>
        {projects.map(([id, name, , , url]) => (
          <a key={id} href={url}>
            <Image
              src={"/clients/" + id + ".png"}
              alt={name}
              width={180}
              height={60}
              className={id}
            />
          </a>
        ))}
      </div>
      <ul
        aria-label="Technologies we use"
        className="wrap flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-border py-5 font-mono text-xs text-muted"
      >
        {[
          "Next.js",
          "Node.js",
          "PostgreSQL",
          "Python",
          "SQL Server",
          "Power BI",
          "Microsoft Excel",
          "Azure",
          "Docker",
        ].map((tool) => (
          <li key={tool}>
            <span aria-hidden="true" className="text-accent">
              {"// "}
            </span>
            {tool}
          </li>
        ))}
      </ul>
      <section id="services" className="tint">
        <div className="wrap">
          <div className="kicker micro">01 / Services</div>
          <h2>Four systems, wired into one engine.</h2>
          <p>
            Software engineering leads. Select a node to see what we deliver,
            which tools we use and how to start an enquiry.{" "}
            <Link className="text-accent" href="/services">
              View all services →
            </Link>
          </p>
          <Systems />
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Built with discipline at every layer.</h2>
          <div className="grid3">
            <article>
              <h3>Performance after launch</h3>
              <p>
                Shared TypeScript contracts keep screens, API endpoints and data
                tables in sync as the software changes.
              </p>
            </article>
            <article>
              <h3>Clear workflows across devices</h3>
              <p>
                Designers and engineers work together to make complex tasks
                easier on desktop, tablet and phone.
              </p>
            </article>
            <article>
              <h3>Data teams can trust</h3>
              <p>
                We connect SQL models to Power BI reports and teach teams how to
                check the numbers in hands-on workshops.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="work">
        <div className="wrap">
          <div className="kicker micro">02 / Selected work</div>
          <h2>Built for everyday use.</h2>
          <p>
            Explore client work on desktop and mobile.{" "}
            <Link className="text-accent" href="/work">
              All projects →
            </Link>
          </p>
          <div className="showcases">
            {projects.map(([id, name, type, desc, url], index) => (
              <div className={"project showcase-" + id} key={id}>
                <div className="project-story">
                  <small className="micro">
                    0{index + 1} / {type}
                  </small>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <a href={url} className="visit">
                    Visit project <ArrowUpRight />
                  </a>
                  <Link
                    className="visit ml-5"
                    href={
                      "/work/" + (id === "locked" ? "beautifully-locked" : id)
                    }
                  >
                    Case study →
                  </Link>
                </div>
                <a className="devices" href={url} aria-label={"Visit " + name}>
                  <div className="screen">
                    <div aria-hidden="true">● ● ●</div>
                    <Image
                      src={"/clients/" + id + ".jpg"}
                      width={1360}
                      height={960}
                      sizes="(max-width: 760px) 80vw, 520px"
                      alt={name + " desktop homepage"}
                    />
                  </div>
                  <div className="phone">
                    <Image
                      src={"/clients/" + id + "-mobile.jpg"}
                      width={780}
                      height={1688}
                      sizes="(max-width: 760px) 23vw, 160px"
                      alt={name + " mobile homepage"}
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="products" className="tint">
        <div className="wrap">
          <div className="kicker micro">03 / Products</div>
          <h2>Delesoft-built software ventures.</h2>
          <p>
            We develop our own software alongside client projects. Explore each
            product from concept to live release.
          </p>
          <ProductCarousel />
        </div>
      </section>
      <section id="about">
        <div className="wrap">
          <div className="kicker micro">04 / Our process</div>
          <h2>A pipeline you can watch move.</h2>
          <p>
            Five stages, each with something to show at the end of it. You’ll
            see what’s happening from the first conversation to release.
          </p>
          <div className="steps">
            {steps.map(([title, desc, output], i) => (
              <article key={title}>
                <small className="micro">0{i + 1}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
                <code>✓ {output}</code>
              </article>
            ))}
          </div>
          <DeliverySignals />
        </div>
      </section>
      <section className="night">
        <div className="wrap">
          <h2>Ideas we’re exploring.</h2>
          <div className="grid3">
            {concepts.map(([name, desc, Icon], i) => (
              <article className="concept" key={name}>
                <Icon />
                <small>Concept</small>
                <div className={"art art" + i} aria-hidden="true">
                  {Array.from({ length: i === 1 ? 7 : 3 }, (_, j) => (
                    <span key={j} />
                  ))}
                </div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="academy" className="tint">
        <div className="wrap academy">
          <GraduationCap />
          <div>
            <small className="micro">Delesoft Academy</small>
            <h2>Build skills. Unlock possibilities.</h2>
            <p>
              Ask about team schedules and upcoming cohorts.{" "}
              <Link className="text-accent" href="/academy">
                Explore Academy →
              </Link>
            </p>
          </div>
          <a
            className="btn"
            href={"mailto:" + email + "?subject=Academy%20training"}
          >
            Enquire about training <ArrowUpRight />
          </a>
        </div>
        <div className="wrap roadmap">
          {courses.map((c) => (
            <article key={c.slug}>
              <h3>
                <Link href={"/academy/" + c.slug}>{c.title} ↗</Link>
              </h3>
              <p>
                {c.level} · {c.format}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="tint">
        <div className="wrap split">
          <div>
            <div className="kicker micro">05 / Contact</div>
            <h2>Tell us what you’re building.</h2>
            <p>
              What should change for your team or your customers? Share what you
              know so far and we’ll help define the scope, timeline and next
              steps.
            </p>
            <a className="contact-link" href={"mailto:" + email}>
              Mail us <ArrowUpRight />
            </a>
            <small className="micro">Netherlands · Remote-first</small>
            <Link
              className="mt-5 inline-block text-sm text-accent"
              href="/work/atlas"
            >
              Explore the Atlas Design System ↗
            </Link>
          </div>
          <Enquiry email={email} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
