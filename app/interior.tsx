import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "./site-shell";
import { art, type Art, type Entry } from "./catalog";
import { MotionLayer } from "./experience";
import "./interior.css";

export function Interior({
  path,
  title,
  lead,
  children,
  cta = "Let’s build what’s next.",
  note = "Tell us what you’re planning. We’ll come back with a clear scope, a realistic timeline and the people behind it.",
  topic,
  back,
}: {
  path: string;
  title: string;
  lead: string;
  children: ReactNode;
  cta?: string | false;
  note?: string;
  topic?: string;
  back?: string;
}) {
  return (
    <main id="top" className="inside">
      <SiteHeader current={path} />
      <MotionLayer />
      <div className="banner">
        <svg
          viewBox="0 0 1200 340"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M0 250 110 222 190 310 M290 72 434 0 454 100 290 72 375 243 M632 242 704 295 780 180 851 172 859 98 780 50 747 44 780 180 859 98 M967 256 1080 300 1224 242" />
          {[
            [110, 222],
            [290, 72],
            [434, 0],
            [454, 100],
            [375, 243],
            [704, 295],
            [780, 180],
            [851, 172],
            [859, 98],
            [780, 50],
            [747, 44],
            [967, 256],
            [1080, 300],
          ].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r="2.7" />
          ))}
        </svg>
        <div className="wrap reveal">
          {back && (
            <a className="eyeline" href={path}>
              ← {back}
            </a>
          )}
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
      {children}
      {cta && (
        <section className="closing">
          <div className="wrap">
            <h2>{cta}</h2>
            <p>{note}</p>
            <div className="actions">
              <a className="btn primary" href={contact(topic)}>
                {topic ? "Get in touch" : "Start a project"} <ArrowUpRight />
              </a>
              <a href={path === "/work" ? "/services" : "/work"}>
                {path === "/work" ? "Explore services" : "See our work"}{" "}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      )}
      <SiteFooter />
    </main>
  );
}
export function contact(topic?: string) {
  return topic ? "/contact?topic=" + encodeURIComponent(topic) : "/contact";
}
export function Band({
  title,
  sub,
  shade = false,
  children,
}: {
  title?: string;
  sub?: string;
  shade?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={shade ? "band shade" : "band"}>
      <div className="wrap">
        {title && <h2>{title}</h2>}
        {sub && <p>{sub}</p>}
        {children}
      </div>
    </section>
  );
}
export function Tiles({
  items,
  columns = 3,
}: {
  items: string[][];
  columns?: number;
}) {
  return (
    <div className={"tile-grid cols-" + columns}>
      {items.map(([label, text], i) => (
        <article className="tile" key={label}>
          <small className="eyeline">0{i + 1}</small>
          <h3>{label}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
export function Picture({ id, alt = "" }: { id: Art; alt?: string }) {
  return (
    <div className="feature-img">
      <Image
        src={art[id]}
        alt={alt}
        width={850}
        height={510}
        sizes="(max-width:760px) 90vw, 620px"
      />
    </div>
  );
}
export function Related({ items, path }: { items: Entry[]; path: string }) {
  return (
    <div className="tile-grid">
      {items.map((item) => (
        <a
          className="tile related"
          key={item.slug}
          href={path + "/" + item.slug}
        >
          <Picture id={item.image} />
          <div>
            <small className="eyeline">{item.category}</small>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <span className="text-link">
              Read {path === "/work" ? "case study" : "article"} ↗
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
export function Feature({
  entry,
  details,
  children,
}: {
  entry: Entry;
  details: string[][];
  children?: ReactNode;
}) {
  return (
    <Band title={entry.headline}>
      <div
        className={"feature" + ("client" in entry ? " project-feature" : "")}
      >
        <Picture id={entry.image} alt={entry.title} />
        <div className="tile facts">
          <dl>
            {details.map(([key, value]) => (
              <div key={key}>
                <dt className="eyeline">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {children}
        </div>
      </div>
    </Band>
  );
}
export const processSteps = [
  ["Discover", "Map workflows, constraints and success criteria."],
  ["Design", "Test a prototype and agree on the data model."],
  ["Build", "Review working software in short iterations."],
  ["Test", "Verify behaviour, accessibility and performance."],
  ["Deploy", "Release, monitor and hand over to your team."],
];
