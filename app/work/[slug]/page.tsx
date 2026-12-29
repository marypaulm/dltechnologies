import { NilipeFlow } from "../../nilipe-flow";
import { notFound } from "next/navigation";
import { projects, studyImages } from "../../catalog";
import { Interior, Band, Tiles, Feature, Related } from "../../interior";
import { Gallery } from "../../experience";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function project(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  return { title: (await project(params)).title + " | Delesoft Work" };
}
export default async function Case({ params }: PageProps<"/work/[slug]">) {
  const p = await project(params);
  return (
    <Interior
      path="/work"
      back="Our work"
      title={p.title}
      lead={p.summary}
      cta="Start a similar project."
      topic={p.title}
    >
      <Feature
        entry={p}
        details={[
          ["Client / Sector", p.client],
          ["Services", p.services],
          ["Technology", p.technology ?? "—"],
          ["Timeline", p.timeline ?? "—"],
          ["Status", p.url ? "Live" : "Client project"],
        ]}
      >
        {p.url && (
          <a className="btn primary" href={p.url}>
            Visit project ↗
          </a>
        )}
      </Feature>
      {p.slug === "nilipe" && (
        <Band
          shade
          title="How Nilipe works."
          sub="Follow a payment from request to receipt. Select any step or play the demo."
        >
          <NilipeFlow />
        </Band>
      )}{" "}
      <Band shade title="Challenge, solution, role and outcome.">
        <Tiles
          columns={2}
          items={[
            ["Challenge", p.challenge],
            ["Solution", p.solution],
            ["Delesoft’s role", p.role],
            ["Outcome", p.outcome + "."],
          ]}
        />
      </Band>
      <Band title={p.url ? "Desktop and mobile." : "Visual direction."}>
        <Gallery title={p.title} images={studyImages(p)} />
      </Band>
      <Band shade title="More projects.">
        <Related
          path="/work"
          items={projects.filter((item) => item !== p).slice(0, 3)}
        />
      </Band>
    </Interior>
  );
}
