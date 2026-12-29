import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featured, site } from "../../data";
import { meta, platforms, Screens, Schema, Stores } from "../../shared";

export const dynamicParams = false;
export function generateStaticParams() {
  return featured.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  return featured.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/work/[slug]">) {
  const p = await lookup(props);
  return meta(
    p.name + " | React Native case study by Abdul Qadeer",
    p.focus + ". " + p.description,
    "/work/" + p.slug,
  );
}
export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const p = await lookup(props);
  const next = featured[(featured.indexOf(p) + 1) % featured.length];
  return (
    <div className="wrap study">
      <Schema
        data={{
          "@type": "Article",
          headline: p.name + " — " + p.focus,
          description: p.description,
          author: { "@type": "Person", name: "Abdul Qadeer", url: site },
          image: site + "/projects/" + p.id + "-0.webp",
          url: site + "/work/" + p.slug,
        }}
      />
      <Link prefetch={false} href="/#projects">
        <ArrowLeft /> Selected work
      </Link>
      <div className="studyTop">
        <div>
          <p className="kicker">Case study · {platforms(p)}</p>
          <h1>{p.name}</h1>
          <p className="summary">{p.description}</p>
          <strong>{p.role}</strong>
          <p>{p.stack?.join(" · ")}</p>
          <Stores p={p} />
        </div>
        <Screens p={p} eager />
      </div>
      <div className="story">
        <h2>{p.focus}</h2>
        <p>{p.requirement}</p>
        <h3>My engineering work</h3>
        <p>{p.solution}</p>
        {p.team && (
          <>
            <h3>Architecture and team delivery</h3>
            <p>
              At OPUS GEEKS, I defined the project structure, navigation and
              coding standards for {p.name}. I assigned tasks, reviewed
              implementations and worked through technical blockers with the
              developers.
            </p>
            <p>{p.team}</p>
          </>
        )}
        <h3>{p.team ? "Release and maintenance" : "Production work"}</h3>
        <p>{p.release}</p>
        <a className="button" href={"/work/" + next.slug}>
          Next · {next.name} <ArrowRight />
        </a>
      </div>
    </div>
  );
}
