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
    "lante",
    "Lante",
    "Property management",
    "From the first listing to a signed lease, Lante brings landlords and tenants into one shared workspace.",
    "https://lante-homepage.vercel.app/",
  ],
  [
    "nilipe",
    "Nilipe",
    "Payments",
    "A seller creates a payment link or QR code. Their customer can pay without installing an app.",
    "https://nilipe-web.vercel.app/",
  ],
  [
    "locked",
    "Beautifully Locked",
    "Studio booking",
    "Visitors can explore loc styles, compare treatments and reserve a studio appointment in French, Dutch or English.",
    "https://beautifully-locked.vercel.app/fr",
  ],
];
const steps = [
  [
    "Discover",
    "Agree on the problem, constraints and measures of success.",
    "discovery.md",
  ],
  ["Design", "Walk through the user flows and test a prototype.", "flows.fig"],
  ["Build", "Review working software in short, regular cycles.", "engine.ts"],
  [
    "Test",
    "Check accessibility, reliability and performance under load.",
    "suite.spec",
  ],
  ["Deploy", "Release, monitor and hand over the documentation.", "deploy.yml"],
];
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
              <a className="btn primary" href="#contact">
                Start a project
              </a>
              <a className="btn" href="/work">
                See selected work <ArrowDownRight />
              </a>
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
      <section id="services" className="tint">
        <div className="wrap">
          <div className="kicker micro">01 / Services</div>
          <h2>Four systems, wired into one engine.</h2>
          <p>
            Select a service to explore how our team takes a product from the
            first sketch to daily use.
          </p>
          <Systems />
        </div>
      </section>
      <section id="work">
        <div className="wrap">
          <div className="kicker micro">02 / Selected work</div>
          <h2>Built for everyday use.</h2>
          <div className="showcases">
            {projects.map(([id, name, type, desc, url], index) => (
              <a className={"project showcase-" + id} href={url} key={id}>
                <div className="project-story">
                  <small className="micro">
                    0{index + 1} / {type}
                  </small>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <span className="visit">
                    Visit project <ArrowUpRight />
                  </span>
                </div>
                <div className="devices">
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
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="products" className="tint">
        <div className="wrap">
          <div className="kicker micro">03 / Products</div>
          <h2>From concept to release.</h2>
          <p>
            We’re exploring where our engineering work can become reusable
            software. Here’s how an idea moves from concept to release.
          </p>
          <div className="roadmap">
            {["Concept", "In development", "Pilot", "Live"].map((s, i) => (
              <article key={s}>
                <small className="micro">P–0{i + 1}</small>
                <h3>{s}</h3>
                <p>
                  {
                    [
                      "Define the problem and who needs it solved.",
                      "Build the smallest useful version.",
                      "Try it with a small group and learn from use.",
                      "Release, monitor and improve.",
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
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
            {steps.map(([title, desc, file], i) => (
              <article key={title}>
                <small className="micro">0{i + 1}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
                <code>✓ {file} · ok</code>
              </article>
            ))}
          </div>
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
          <small>
            Illustrative concepts only. Product details and availability are
            unconfirmed.
          </small>
        </div>
      </section>
      <section id="academy" className="tint">
        <div className="wrap academy">
          <GraduationCap />
          <div>
            <small className="micro">Delesoft Academy</small>
            <h2>Build skills. Unlock possibilities.</h2>
            <p>
              Practical learning in Excel, SQL, Power BI and data analytics.
            </p>
          </div>
          <a
            className="btn"
            href={"mailto:" + email + "?subject=Academy%20training"}
          >
            Enquire about training <ArrowUpRight />
          </a>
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
              {email} <ArrowUpRight />
            </a>
            <small className="micro">Netherlands · Remote-first</small>
          </div>
          <Enquiry email={email} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
