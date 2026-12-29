import { Interior, Band, processSteps, Tiles } from "../interior";
export const metadata = { title: "About | Delesoft Technologies" };
export default function About() {
  return (
    <Interior
      path="/about"
      title="One Netherlands-based team uniting engineering, design, data, and training."
      lead="Focused, hands-on courses in Excel, SQL, Power BI, and Data Analytics. No
payments or student logins required. Enquire directly to arrange cohorts or in-
company workshops."
    >
      <Band>
        <div className="tile-grid cols-2">
          <article className="tile">
            <span className="eyeline">01 / Our story</span>
            <h2>Start with the work.</h2>
            <p>
            Delesoft is a technology and software development company that specializes in building innovative, scalable, and user-centered digital solutions. The company combines technical expertise with business management to develop software that addresses real-world challenges and helps businesses improve their productivity and growth.
Its areas of expertise include:
Custom software and cloud-native application development
            </p>
          </article>
          <article className="tile">
            <span className="eyeline">02 / Our mission</span>
            <h2>Leave teams in control.</h2>
            <p>
             Delesoft aims to empower businesses through innovative, reliable, scalable and efficient software solutions that:
<ul>
  <li>Improve productivity and operational efficiency.</li>
  <li>Solve real-world business challenges.</li>
  <li>Drive innovation and sustainable growth.</li>
  <li>Align technology with business objectives.</li>
  <li>Deliver long-term value to clients.</li>
</ul>
            </p>
          </article>
        </div>
      </Band>
      <Band
        title="Five-stage engineering pipeline."
        sub="Every phase ends with something you can review."
        shade
      >
        <Tiles columns={5} items={processSteps} />
      </Band>
      <Band>
        <Tiles
          items={[
            [
              "Engineering clarity",
              "Readable architecture, plain-language estimates and a clear scope.",
            ],
            [
              "Accessible craft",
              "Interfaces that work across devices, input methods and motion preferences.",
            ],
            [
              "Long-term ownership",
              "Documentation, testing and practical training built into delivery.",
            ],
          ]}
        />
      </Band>
      <Band
        title="People behind the systems."
        sub="Meet the people responsible for technical direction and client delivery."
        shade
      >
        <div className="tile-grid cols-2">
          {[
            ["Mary Joseph", "Founder & CTO"],
            ["Paul John", "Co-founder & CEO"],
          ].map(([name, role]) => (
            <article className="tile person" key={name}>
              <div className="portrait" aria-hidden="true" />
              <div>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            </article>
          ))}
        </div>
      </Band>
    </Interior>
  );
}
