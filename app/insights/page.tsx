import { articles } from "../articles";
import { Band, Interior, Picture } from "../interior";
import { Filter } from "../experience";
export const metadata = { title: "Insights | Delesoft Technologies" };
export default function Insights() {
  return (
    <Interior
      path="/insights"
      title="Insights from the engineering desk."
      lead="Practical articles on software, design, data and digital skills."
      cta="Have a topic in mind?"
      note="Tell us what you’d like to read about or what you’re trying to solve."
      topic="General enquiry"
    >
      <Band title="Read, learn, apply.">
        <div className="journal">
          <Filter
            labels={["Software", "Design", "Data", "Training"]}
            groups={articles.map((a) => a.category)}
          >
            {articles.map((a) => (
              <a
                key={a.slug}
                className="tile related"
                href={"/insights/" + a.slug}
              >
                <Picture id={a.image} />
                <div>
                  <small className="eyeline">{a.category}</small>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <span className="text-link">Read article →</span>
                </div>
              </a>
            ))}
          </Filter>
        </div>
      </Band>
    </Interior>
  );
}
