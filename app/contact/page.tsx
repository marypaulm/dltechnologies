import { Mail, MapPin } from "lucide-react";
import { Interior, Band } from "../interior";
import { email } from "../site-shell";
import { Enquiry } from "../enquiry";
import { courses, projects, ventures } from "../catalog";
export const metadata = { title: "Contact | Delesoft Technologies" };
const topics = Array.from(
  new Set([
    "Software engineering",
    "Product design",
    "Data & analytics",
    "Training",
    ...courses.map((c) => c.title),
    ...ventures.map((v) => v.title),
    ...projects.map((p) => p.title),
    "General enquiry",
    "Privacy",
  ]),
);
export default function Contact() {
  return (
    <Interior
      path="/contact"
      title="Start a project or training enquiry."
      lead="Share your goals, timeline or questions with our team in the Netherlands."
      cta={false}
    >
      <Band>
        <div className="contact-layout">
          <Enquiry email={email} topics={topics} />
          <aside>
            <div className="tile">
              <p>
                <MapPin size={19} />
                 Voorbeeldstraat 12,
5611 AB Eindhoven, Netherlands
              </p>
              <a className="underline" href={"mailto:" + email}>
                <Mail size={19} />
                Mail us
              </a>
            </div>
            <div className="tile">
              <h2>What happens next?</h2>
              <ol>
                <li>Review your message and send it from your email app.</li>
                <li>We reply with questions or suggest a short call.</li>
                <li>We agree on the scope, approach and timeline.</li>
              </ol>
            </div>
          </aside>
        </div>
      </Band>
    </Interior>
  );
}
