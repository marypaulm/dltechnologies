import { notFound } from "next/navigation";
import { courses } from "../../catalog";
import { Interior, Band, Feature, Tiles, Picture } from "../../interior";
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));
async function course(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return courses.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/academy/[slug]">) {
  return { title: (await course(params)).title + " | Delesoft Academy" };
}
export default async function Course({ params }: PageProps<"/academy/[slug]">) {
  const c = await course(params);
  return (
    <Interior
      path="/academy"
      back="Academy"
      title={c.title}
      lead={c.summary}
      cta="Enquire about this course."
      topic={c.title}
      note="Share your goals and group size. We’ll reply with dates, format and the next steps."
    >
      <Feature
        entry={c}
        details={[
          ["Level", c.level],
          ["Indicative duration", c.weeks + " weeks"],
          ["Format", c.format],
          ["Audience", c.audience],
        ]}
      />
      <Band shade title="What you will be able to do.">
        <div className="feature equal">
          <div>
            <h3>By the end of the course you can</h3>
            <ul>
              {c.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <Picture id={c.image === "data" ? "training" : "data"} />
        </div>
      </Band>
      <Band title="Audience, prerequisites and topics.">
        <Tiles
          items={[
            ["Audience", c.audience],
            ["Prerequisites", c.requires],
            ["Topics", c.topics.join(", ") + "."],
          ]}
        />
      </Band>
      <Band shade title="Three steps, no account needed.">
        <Tiles
          items={[
            ["Enquire", "Tell us about your group and goals."],
            ["Reply", "We send suitable dates and formats."],
            ["Confirm", "Agree on the schedule and materials."],
          ]}
        />
      </Band>
    </Interior>
  );
}
