import Image from "next/image";
import { connection } from "next/server";
import { experienceYears } from "./experience";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Layers,
  GitPullRequest,
  Users,
  Code2,
  Rocket,
  BriefcaseBusiness,
  Smartphone,
  LayoutGrid,
} from "lucide-react";
import {
  featured,
  others,
  previousExperience,
  linkedin,
  github,
  site,
  title,
  skills,
  type Project,
  type Study,
} from "./data";
import {
  Resume,
  Social,
  Stores,
  Screens,
  platforms,
  Schema,
  meta,
} from "./shared";
import HomeMotion from "./home-motion";
import Showcase from "./showcase";

export const metadata = meta(
  "Abdul Qadeer | " + title,
  "Explore 12 published apps and six case studies by Abdul Qadeer, a senior React Native engineer leading three developers in Karachi and open to remote roles.",
);

const leadership = [
  [
    Layers,
    "Mobile architecture",
    "I set up projects and define how screens share navigation, state, authentication and API logic. I design reusable components so developers can build new screens consistently.",
  ],
  [
    GitPullRequest,
    "Code quality",
    "I review GitHub pull requests before merging, explain changes against our coding standards and work with developers to refactor fragile code.",
  ],
  [
    Users,
    "Team leadership",
    "I turn requirements into weekly tasks, assign owners and mentor three React Native developers. When someone gets stuck, we work through the issue together.",
  ],
  [
    Code2,
    "Hands-on engineering",
    "I build features with Firebase and Google Maps, trace failed payments across app and API code, and debug subscriptions. I also resolve CocoaPods and Gradle issues and test Android builds with ADB.",
  ],
  [
    Rocket,
    "Production delivery",
    "I manage signing, provisioning and TestFlight distribution, submit builds through App Store Connect and Google Play Console, respond to reviewers and ship hotfixes.",
  ],
] as const;
const experience = [
  {
    company: "OPUS GEEKS",
    period: "Oct 2024 – Present",
    role: "Team Lead React Native Engineer",
    description:
      "I lead three React Native developers and designed the architecture for six published apps. I work alongside the team on payments, subscriptions and native builds, from the first pull request through production support.",
  },
  ...previousExperience,
];

function Card({ p }: { p: Project | Study }) {
  const study = "slug" in p ? p : null;
  return (
    <article data-stack={p.stack?.join(" ")}>
      <a
        className="visual"
        href={study ? "/work/" + study.slug : (p.appStore ?? p.playStore)}
        aria-label={p.name + (study ? " case study" : " store listing")}
      >
        {study ? (
          <Screens p={study} />
        ) : (
          <div className={"preview " + p.tone}>
            <Image
              src={"/projects/" + p.id + "-screen.jpg"}
              alt={p.name + " store preview of " + p.category.toLowerCase()}
              fill
              sizes="(max-width:600px) 85vw, 340px"
            />
          </div>
        )}
      </a>
      <div className="info">
        <div className="appTitle">
          <Image
            src={"/projects/" + p.id + "-icon.webp"}
            alt=""
            unoptimized
            width={46}
            height={46}
          />
          <div>
            <h3>{p.name}</h3>
            <small>{platforms(p)}</small>
          </div>
        </div>
        <p>{p.description}</p>
        {study && <strong>{study.role}</strong>}
        {p.contributions && <p>{p.contributions.join(" ")}</p>}
        {study && <small>{p.stack?.join(" · ")}</small>}
        <div className="cardEnd">
          {study && (
            <a className="caseLink" href={"/work/" + study.slug}>
              View Case Study <ArrowUpRight />
            </a>
          )}
          <Stores p={p} />
        </div>
      </div>
    </article>
  );
}
export default async function Home() {
  await connection();
  const { software: completedYears, reactNative } = experienceYears();
  // Match the résumé's 5+ headline until the next annual increase.
  const software = Math.max(5, completedYears);
  const highlights = [
    [BriefcaseBusiness, `${software}+ Years`, "In software development"],
    [Smartphone, "15+", "Apps I helped publish"],
    [LayoutGrid, featured.length + others.length, "Published apps shown"],
    [Users, "3", "Developers I lead"],
  ] as const;
  return (
    <>
      <HomeMotion />
      <Schema
        data={{
          "@type": "Person",
          name: "Abdul Qadeer",
          url: site,
          jobTitle: title,
          sameAs: [linkedin, github],
          worksFor: { "@type": "Organization", name: "OPUS GEEKS" },
          knowsAbout: [
            "React Native",
            "TypeScript",
            "Mobile architecture",
            "iOS",
            "Android",
          ],
        }}
      />
      <div className="wrap">
        <section className="hero">
          <div className="intro">
            <p className="available">
              <span />
              Open to remote opportunities
            </p>
            <h1>
              Abdul Qadeer<span>.</span>
            </h1>
            <p className="role">
              Senior React Native Engineer <span>|</span> Mobile Team Lead
            </p>
            <p className="summary">
              I design mobile architecture, lead three developers at OPUS GEEKS
              and build iOS and Android apps. I use my full-stack experience to
              debug payments and subscriptions, and manage releases on both
              stores.
            </p>
            <div className="actions">
              <Resume />
              <a className="button" href="#projects">
                View Selected Work <ArrowDown />
              </a>
            </div>
            <div className="links social">
              <span>
                <MapPin /> Karachi, Pakistan
              </span>
              <Social />
            </div>
          </div>
          <Showcase
            apps={[0, 1, 4, 5, 2, 3].map((i) => {
              const { name, slug, id, screens } = featured[i];
              return { name, slug, id, screens };
            })}
          />
        </section>
        <section className="metrics" aria-label="Career highlights">
          {highlights.map(([Icon, value, label]) => (
            <div key={label}>
              <Icon />
              <div>
                <strong>{value}</strong>
                {label}
              </div>
            </div>
          ))}
        </section>
        <section id="projects" className="block">
          <div className="sectionHead">
            <div>
              <p className="kicker">Portfolio</p>
              <h2>Selected work</h2>
            </div>
            <fieldset>
              <legend>Filter applications by technology</legend>
              {["All apps", "Payments", "Firebase", "Maps & camera"].map(
                (label, i) => (
                  <label key={label}>
                    <input
                      type="radio"
                      name="focus"
                      value={i}
                      defaultChecked={!i}
                    />
                    <span>{label}</span>
                  </label>
                ),
              )}
            </fieldset>
          </div>
          <div className="grid">
            {featured.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
          <div className="additional">
            <h2>More published apps</h2>
            <div className="grid">
              {others.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="tint" id="leadership">
        <div className="wrap block split">
          <div>
            <p className="kicker">At OPUS GEEKS</p>
            <h2>Engineering leadership</h2>
          </div>
          <div>
            {leadership.map(([Icon, label, copy]) => (
              <div className="row" key={label}>
                <Icon />
                <div>
                  <h3>{label}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className="block split" id="experience">
          <div>
            <p className="kicker">Career</p>
            <h2>Experience</h2>
            <p>
              {software}+ Years of Software Development Experience
              <br />
              {reactNative}+ Years of React Native Experience
            </p>
            <Resume />
          </div>
          <div>
            {experience.map((job) => (
              <div className="job" key={job.company}>
                <small>{job.period}</small>
                <h3>{job.company}</h3>
                <strong>{job.role}</strong>
                <p>{job.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="block" id="skills">
          <p className="kicker">Skills</p>
          <h2>Technical expertise</h2>
          <div className="grid">
            {skills.map(([label, items]) => (
              <div key={label}>
                <h3>{label}</h3>
                <p>{items}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
