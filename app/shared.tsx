import Screenshot from "./screenshot";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { github, linkedin, site, type Project, type Study } from "./data";
import type { Metadata } from "next";

export function meta(title: string, description: string, path = "/"): Metadata {
  const url = site + path;
  const images = [
    {
      url: site + "/share.png",
      width: 1200,
      height: 630,
      alt: "Abdul Qadeer, Senior React Native Engineer and Mobile Team Lead",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Resume() {
  return (
    <a
      className="button primary"
      href="/resume.pdf"
      download="Abdul-Qadeer-Resume.pdf"
    >
      <Download /> Download Resume
    </a>
  );
}
export function Social() {
  return (
    <>
      <a href={linkedin} target="_blank" rel="noreferrer">
        <Linkedin />
        LinkedIn
      </a>
      <a href={github} target="_blank" rel="noreferrer">
        <Github />
        GitHub
      </a>
    </>
  );
}
export function platforms(p: Project) {
  return [p.appStore && "iOS", p.playStore && "Android"]
    .filter(Boolean)
    .join(" & ");
}
export function Stores({ p }: { p: Project }) {
  return (
    <div className="links">
      {[
        ["App Store", p.appStore],
        ["Google Play", p.playStore],
      ].map(
        ([label, url]) =>
          url && (
            <a
              key={url}
              href={url}
              aria-label={label + " for " + p.name}
              target="_blank"
              rel="noreferrer"
            >
              {label}
              <ArrowUpRight />
            </a>
          ),
      )}
    </div>
  );
}
export function Screens({ p, eager = false }: { p: Study; eager?: boolean }) {
  return (
    <div className={"screens " + p.tone}>
      {p.screens.map((text, i) => (
        <Screenshot
          key={text}
          id={p.id}
          index={i}
          alt={p.name + " — " + text}
          eager={eager}
        />
      ))}
    </div>
  );
}
