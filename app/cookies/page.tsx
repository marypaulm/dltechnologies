import { Band, Interior } from "../interior";
import { Preferences } from "./preferences";
export const metadata = { title: "Cookie notice | Delesoft Technologies" };
export default function Cookies() {
  return (
    <Interior
      path="/cookies"
      title="Cookie notice."
      lead="What cookies and similar technologies this website uses, and how you control them. Sample text: it needs legal review before publication."
      cta="Questions about cookies?"
      topic="Privacy"
      note="Ask us about browser storage or changing your preferences."
    >
      <Band title="Cookies by category.">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {["Category", "Purpose", "Examples", "Consent"].map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Strictly necessary",
                  "Save your settings locally",
                  "Theme and consent preferences",
                  "Always on",
                ],
                [
                  "Analytics",
                  "Measure site usage",
                  "Currently inactive",
                  "Only with consent",
                ],
                [
                  "Embedded media",
                  "Play third-party content",
                  "Currently inactive",
                  "Only with consent",
                ],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>
      <Band
        shade
        title="Choose what you allow."
        sub="Optional categories are off by default. This site currently loads no analytics or third-party video players."
      >
        <Preferences />
      </Band>
    </Interior>
  );
}
