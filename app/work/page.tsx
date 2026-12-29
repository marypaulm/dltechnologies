import { projects, studyImages } from "../catalog";
import { Interior, Band, Picture } from "../interior";
import { Filter, Gallery } from "../experience";
export const metadata = { title: "Our Work | Delesoft Technologies" };
export default function Work() {
  return (
    <Interior
      path="/work"
      title="Selected engineering, product, and data projects."
      lead="Browse client projects by discipline, from websites and mobile apps to design systems and data platforms."
    >
      <Band>
        <Filter
          labels={["UX/UI", "Websites", "Web apps", "Mobile", "Data"]}
          groups={projects.map((p) => p.category)}
        >
          {projects.map((p, i) => (
            <article key={p.slug} className="tile listing">
              <div className="row">
                <span className="eyeline">
                  0{i + 1} / {p.category}
                </span>
                <span className="badge">Client project</span>
              </div>
              <div
                className={
                  "device " + (p.category === "Mobile" ? "handset" : "")
                }
              >
                <div>
                  ● ● ● <span>{p.title}</span>
                </div>
                <a href={"/work/" + p.slug}>
                  <Picture id={p.image} alt={p.title} />
                </a>
                <Gallery title={p.title} preview images={studyImages(p)} />
              </div>
              <h2>
                <a href={"/work/" + p.slug}>{p.title}</a>
              </h2>
              <p>{p.summary}</p>
              <div className="row tail">
                <span>{p.outcome}</span>
                <a className="text-link" href={"/work/" + p.slug}>
                  View project ↗
                </a>
              </div>
            </article>
          ))}
        </Filter>
      </Band>
    </Interior>
  );
}
