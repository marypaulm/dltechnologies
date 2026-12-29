import Link from "next/link";
import { Interior, Band } from "./interior";
export default function Missing() {
  return (
    <Interior
      path="/404"
      title="This page has wandered off."
      lead="The address may have changed or the page may no longer exist."
      cta="Still stuck?"
      note="Tell us what you were looking for and we’ll help you find it."
    >
      <Band title="Where would you like to go?">
        <div className="tile-grid cols-4">
          {[
            ["Services", "Engineering, design, data and training."],
            ["Work", "Projects and case studies."],
            ["Academy", "Practical training for teams."],
            ["Contact", "Talk to the team."],
          ].map(([title, description]) => (
            <Link key={title} className="tile" href={"/" + title.toLowerCase()}>
              <h3>{title} ↗</h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </Band>
    </Interior>
  );
}
