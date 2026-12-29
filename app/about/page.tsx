import Image from "next/image";
import { email } from "../site-shell";
import { Interior, Band, processSteps, Tiles } from "../interior";
export const metadata = { title: "About | Delesoft Technologies" };
export default function About() {
  return (
    <Interior
      path="/about"
      title="One Netherlands-based team uniting engineering, design, data, and training."
      lead="We build software around the way businesses work, connect their data and train the people who use it."
    >
      <Band>
        <article className="tile person">
          <div className="founder-photo">
            <Image
              className="portrait"
              src="/editorial/founder.jpeg"
              width={558}
              height={650}
              sizes="(max-width: 760px) 86vw, 380px"
              alt="Mary Paul Mueni, founder of Delesoft Technologies"
            />
          </div>
          <div>
            <span className="eyeline">Founder, Delesoft Technologies</span>
            <h2>Mary Paul Mueni</h2>
            <p>
              Her background in business management and software engineering
              informs how Delesoft approaches client work. As a Big Data
              professional, she also brings a focus on turning business data
              into information teams can use in everyday decisions.
            </p>
            <h3>Credentials</h3>
            <ul>
              <li>Bachelor’s degree in Business Management</li>
              <li>Bachelor’s degree in ICT &amp; Software Engineering</li>
              <li>Big Data professional</li>
            </ul>
            <a className="text-link" href={"mailto:" + email}>
              {email} ↗
            </a>
          </div>
        </article>
      </Band>
      <Band>
        <div className="tile-grid cols-2">
          <article className="tile">
            <span className="eyeline">01 / Our story</span>
            <h2>Start with the work.</h2>
            <p>
              Delesoft builds custom software and cloud applications. We start
              by learning how a team works, then design tools that help people
              complete everyday tasks and make sense of their data.
            </p>
          </article>
          <article className="tile">
            <span className="eyeline">02 / Our mission</span>
            <h2>Leave teams in control.</h2>
            <p>We design software to help businesses meet these goals.</p>
            <ul>
              <li>Improve productivity and operational efficiency.</li>
              <li>Solve real-world business challenges.</li>
              <li>Drive innovation and sustainable growth.</li>
              <li>Align technology with business objectives.</li>
              <li>Deliver long-term value to clients.</li>
            </ul>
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
    </Interior>
  );
}
