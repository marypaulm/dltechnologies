import { courses } from "../catalog";
import { Interior, Band, contact } from "../interior";
import { Clock3, Layers, Monitor } from "lucide-react";
export const metadata = { title: "Academy | Delesoft Technologies" };
export default function Academy() {
  return (
    <Interior
      path="/academy"
      title="Practical digital skills training for modern teams."
      lead="Focused, hands-on courses in Excel, SQL, Power BI and data analytics. Enquire directly to arrange a cohort or an in-company workshop."
      cta="Which course fits your team?"
      topic="Training"
      note="Share your goals, group size and preferred dates. We’ll help you choose the right level and format."
    >
      <Band>
        <div className="catalog-grid">
          {courses.map((c) => (
            <article key={c.slug} className="tile listing course">
              <h2>
                <a href={"/academy/" + c.slug}>{c.title}</a>
              </h2>
              <p>{c.summary}</p>
              <div className="course-info">
                <span>
                  <Layers />
                  {c.level}
                </span>
                <span>
                  <Monitor />
                  {c.format}
                </span>
                <span>
                  <Clock3 />
                  {c.weeks} weeks
                </span>
              </div>
              <small className="eyeline">Core topics</small>
              <ul>
                {c.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="row tail">
                <a className="btn primary" href={contact(c.title)}>
                  Enquire about {c.title} ↗
                </a>
                <a className="text-link" href={"/academy/" + c.slug}>
                  Course details →
                </a>
              </div>
            </article>
          ))}
        </div>
      </Band>
    </Interior>
  );
}
