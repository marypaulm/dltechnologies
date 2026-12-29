import { Band, Interior } from "../interior";
import { email } from "../site-shell";
export const metadata = { title: "Privacy notice | Delesoft Technologies" };
const sections = [
  [
    "Who we are",
   "Delesoft Technologies is a Netherlands-based IT and software company and the controller of personal data collected through this website. You can reach us at " +
      email +
      ".",
  ],
  [
    "What we collect",
    "When you send an enquiry we collect your name, email address, organisation (optional), enquiry type, message and the date you sent it. We do not collect payment card data on this website.",
  ],
  [
    "Why we use it, and our legal basis",
    "•  To reply to your enquiry: legitimate interests or steps before a contract•  To arrange training you ask about: steps before a contract• To measure website use: only with your consent",
  ],
  [
    "Who receives it",
    "Enquiries are received by the Delesoft team. We use email and website hosting providers as processors under data processing agreements. We do not sell personal data.",
  ],
  [
    "Your preferences",
    "Your colour theme and cookie choices are stored in this browser. You can change them on the site or clear them in your browser settings.",
  ],
  [
    "How long we keep it",
    "Sample retention period: enquiry records are kept for up to 24 months after the last contact and then deleted, unless the law requires longer. Delesoft to confirm.",
  ],
  [
"Your rights",
"You can ask to access, correct or delete your personal data, restrict or object to its use, and request a copy of it. You can also complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens)."
  ],
  [
    "Contact us",
    "Email " +
      email +
      " with the subject Privacy. Include enough information to identify the enquiry, without sending passwords or identification documents.",
  ],
];
export default function Privacy() {
  return (
    <Interior
      path="/privacy"
      title="Privacy notice."
      lead="How Delesoft handles information you share through this website."
      cta="Questions about privacy?"
      topic="Privacy"
      note="Contact our team about your information or a previous enquiry."
    >
      <Band title="Your data, in plain language.">
        <div className="reading">
          {sections.map(([h, p], i) => (
            <div className="reveal" key={h}>
              <h3>
                {i + 1}. {h}
              </h3>
              <p>{p}</p>
            </div>
          ))}
          <a href="/cookies" className="text-link">
            Manage cookie preferences →
          </a>
        </div>
      </Band>
    </Interior>
  );
}
