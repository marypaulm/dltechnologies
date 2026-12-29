import { ventures } from "../catalog";
import { Interior, Band, Picture, contact } from "../interior";
import { Filter, Gallery } from "../experience";
export const metadata = { title: "Products | Delesoft Technologies" };
export default function Products() {
  return (
    <Interior
      path="/products"
      title="Delesoft-built software ventures."
      lead="Explore the product portfolio by stage. Contact us to confirm availability."
    >
      <Band>
        <Filter
          labels={["Live", "Pilot", "In development", "Concept"]}
          groups={ventures.map((p) => p.status)}
        >
          {ventures.map((p) => (
            <article key={p.slug} className="tile listing">
              <div className="row">
                <span className="eyeline">Internal / {p.category}</span>
                <span className="badge">{p.status}</span>
              </div>
              <div className="device">
                <div>
                  ● ● ● <span>{p.title} / Preview</span>
                </div>
                <a href={"/products/" + p.slug}>
                  <Picture id={p.image} alt={p.title} />
                </a>
                <Gallery
                  title={p.title}
                  images={[p.image, "studio", "tablet"]}
                  preview
                />
              </div>
              <h2>
                <a href={"/products/" + p.slug}>{p.title} ↗</a>
              </h2>
              <p>{p.summary}</p>
              <div className="row tail">
                <a className="btn primary" href={contact(p.title)}>
                  Request product brief ↗
                </a>
                <a className="text-link" href={"/products/" + p.slug}>
                  View details →
                </a>
              </div>
            </article>
          ))}
        </Filter>
      </Band>
    </Interior>
  );
}
