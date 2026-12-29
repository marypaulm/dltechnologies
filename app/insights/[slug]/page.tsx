import { notFound } from "next/navigation";
import { articles } from "../../articles";
import { Band, Interior, Picture, Related } from "../../interior";
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
async function article(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  return { title: (await article(params)).title + " | Delesoft Insights" };
}
export default async function Post({ params }: PageProps<"/insights/[slug]">) {
  const a = await article(params);
  return (
    <Interior
      path="/insights"
      back="Insights"
      title={a.title}
      lead={a.category + " · " + a.summary}
      cta="Planning a project?"
    >
      <Band title={a.headline}>
        <div className="article-cover">
          <Picture id={a.image} />
        </div>
        <div className="reading">
          {a.sections.map(([h, p], i) => (
            <div className="reveal" key={h}>
              <h3>
                {i + 1}. {h}
              </h3>
              <p>{p}</p>
            </div>
          ))}
          <h3>Quick checklist</h3>
          <ul>
            {a.check.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Band>
      <Band shade title="Related articles.">
        <Related
          path="/insights"
          items={articles
            .filter((other) => other !== a)
            .sort(
              (x, y) =>
                Number(y.category === a.category) -
                Number(x.category === a.category),
            )
            .slice(0, 3)}
        />
      </Band>
    </Interior>
  );
}
