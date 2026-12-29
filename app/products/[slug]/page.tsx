import { NilipeFlow } from "../../nilipe-flow";
import { notFound } from "next/navigation";
import { ventures } from "../../catalog";
import { Interior, Band, Feature, Tiles } from "../../interior";
import { Gallery } from "../../experience";
export const generateStaticParams = () =>
  ventures.map(({ slug }) => ({ slug }));
async function venture(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return ventures.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">) {
  return { title: (await venture(params)).title + " | Delesoft Products" };
}
export default async function Product({
  params,
}: PageProps<"/products/[slug]">) {
  const p = await venture(params);
  return (
    <Interior
      path="/products"
      back="Products"
      title={p.title}
      lead={p.summary}
      cta="Request a product brief."
      topic={p.title}
      note="Tell us what you’d like to know. We’ll confirm the product stage, availability and next steps."
    >
      <Feature
        entry={p}
        details={[
          ["Stage", p.status],
          ["Product area", p.category],
          ["Audience", p.audience],
          ["Availability", "Contact our team to check availability."],
        ]}
      />
      {p.slug === "nilipe" ? (
        <Band
          shade
          title="How Nilipe works."
          sub="Follow a payment from request to receipt. Select any step or play the demo."
        >
          <NilipeFlow />
        </Band>
      ) : (
        <Band shade title={p.title + " features."}>
          <Tiles items={p.features} />
        </Band>
      )}{" "}
      <Band
        title="Product gallery."
        sub={
          p.slug === "nilipe"
            ? "Desktop and mobile previews."
            : "Visual concepts for the product."
        }
      >
        <Gallery
          title={p.title}
          images={
            p.slug === "nilipe"
              ? ["nilipe", "nilipeMobile"]
              : [p.image, "studio", "tablet"]
          }
        />
      </Band>
    </Interior>
  );
}
