import Showcase from "./showcase";
import AnimatedMain from "./animated-main";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Check,
  Smartphone,
  Users,
  Layers,
  BriefcaseBusiness,
} from "lucide-react";

const email = "aq579733@gmail.com";
const linkedin = "https://www.linkedin.com/in/abdul-qadeer-887332242/";
const github = "https://github.com/qdr108";
const interview = `mailto:${email}?subject=Software%20Engineering%20Opportunity%20-%20Abdul%20Qadeer`;
const projectInquiry = `mailto:${email}?subject=Project%20Inquiry%20-%20Abdul%20Qadeer`;

type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  contributions?: string[];
  stack?: string[];
  tone: "rose" | "green" | "yellow" | "blue";
} & (
  | { appStore: string; playStore?: string; iosPending?: never }
  | { appStore?: never; playStore: string; iosPending?: true }
);

const projects: Project[] = [
  {
    id: "race-tracker",
    name: "RaceTracker",
    category: "Motorsports discovery",
    description:
      "Helps motorsports fans find tracks and racing events across the continental United States.",
    contributions: [
      "Implemented in-app subscriptions and improved the free-trial flow.",
      "Configured Android release signing and enabled R8 code shrinking.",
    ],
    stack: ["React Native", "Google Play Billing", "Android R8"],
    playStore: "https://play.google.com/store/apps/details?id=org.RaceTracker.co",
    appStore: "https://apps.apple.com/us/app/the-racetracker/id6809799936",
    tone: "rose",
  },
  {
    id: "6712045315",
    name: "Wedstimate",
    category: "Wedding vendor marketplace",
    description:
      "A two-sided mobile marketplace connecting couples with wedding vendors.",
    contributions: [
      "Built marketplace flows with React Native and TypeScript.",
      "Integrated Stripe payments, Firebase messaging and push notifications.",
    ],
    stack: ["React Native", "TypeScript", "Stripe", "Firebase"],
    appStore:
      "https://apps.apple.com/us/app/wedstimate-wedding-vendors/id6712045315",
    playStore:
      "https://play.google.com/store/apps/details?id=com.wedstimatemobileapp&hl=en",
    tone: "rose",
  },
  {
    id: "6807081223",
    name: "AIPA Age in Place Analysis",
    category: "Home safety & accessibility",
    description:
      "Guides homeowners and professionals through room-by-room assessments, turning photos, notes, and safety concerns into a report.",
    contributions: [
      "Integrated Google Cloud Translation and added language support.",
      "Improved purchase verification and feedback during in-app checkout.",
    ],
    stack: ["React Native", "TypeScript", "Google Cloud Translation", "In-App Purchases"],
    appStore: "https://apps.apple.com/us/app/aipa-age-in-place-analysis/id6807081223",
    playStore: "https://play.google.com/store/apps/details?id=com.aipe.co",
    tone: "blue",
  },
  {
    id: "1558076083",
    name: "Jitt Entertainment",
    category: "Video contests",
    description:
      "A platform where creators submit videos, share challenges, and compete in talent contests.",
    contributions: [
      "Built competition deep links so shared links open the relevant contest.",
      "Refactored Adapty integration and improved expired-session handling.",
    ],
    stack: ["React Native", "Deep Linking", "Adapty"],
    appStore: "https://apps.apple.com/us/app/jitt-entertainment-contest/id1558076083",
    playStore: "https://play.google.com/store/apps/details?id=com.jittentertainment1",
    tone: "yellow",
  },
  {
    id: "6755741544",
    name: "Clean N Sober",
    category: "Recovery & wellness",
    description:
      "A cross-platform recovery app with subscription purchase flows and notifications.",
    contributions: [
      "Delivered mobile features with Redux Toolkit and Firebase.",
      "Integrated Apple In-App Purchases, Google Play Billing and push notifications.",
    ],
    stack: ["React Native", "Redux Toolkit", "Apple IAP", "Play Billing"],
    appStore: "https://apps.apple.com/us/app/clean-n-sober/id6755741544",
    playStore:
      "https://play.google.com/store/apps/details?id=com.CleanNSober.co",
    tone: "green",
  },
  {
    id: "6744337395",
    name: "Cruisimity",
    category: "Social navigation",
    description:
      "Location-aware experiences for a driving community, with maps and real-time interactions.",
    contributions: [
      "Delivered Google Maps, geolocation and Firebase-powered mobile features.",
      "Supported real-time interactions and iOS release workflows.",
    ],
    stack: ["React Native", "Google Maps", "Geolocation", "Firebase"],
    appStore: "https://apps.apple.com/us/app/cruisimity/id6744337395",
    tone: "yellow",
  },
  {
    id: "6781012948",
    name: "Receipts to Riches",
    category: "Receipt rewards",
    description:
      "A receipt-focused mobile product released on both iOS and Android.",
    contributions: [
      "Contributed to React Native mobile delivery and production build readiness.",
      "Supported App Store and Google Play release preparation.",
    ],
    stack: ["React Native", "TypeScript", "REST APIs", "Firebase"],
    appStore: "https://apps.apple.com/us/app/receipts-to-riches/id6781012948",
    playStore:
      "https://play.google.com/store/apps/details?id=com.receiptstoriches.app",
    tone: "yellow",
  },
  {
    id: "6769825911",
    name: "Fence Space",
    category: "Cross-platform mobile product",
    description:
      "A production mobile application delivered across iOS and Android.",
    contributions: [
      "Implemented React Native features and API integrations.",
      "Contributed to release preparation and deployment on both stores.",
    ],
    stack: ["React Native", "TypeScript", "REST APIs", "Firebase"],
    appStore: "https://apps.apple.com/us/app/fence-space/id6769825911",
    playStore:
      "https://play.google.com/store/apps/details?id=com.fencespace.app",
    tone: "green",
  },
  {
    id: "6758163806",
    name: "EYEQ APP",
    category: "AI-powered wellness",
    description:
      "A wellness product bringing authentication and camera capabilities into a mobile experience.",
    contributions: [
      "Implemented authentication, Firebase and camera/device features.",
      "Supported App Store deployment readiness.",
    ],
    stack: ["React Native", "TypeScript", "Vision Camera", "Firebase"],
    appStore: "https://apps.apple.com/us/app/eyeq-app/id6758163806",
    playStore: "https://play.google.com/store/apps/details?id=com.eyeApp.co",
    tone: "rose",
  },
  {
    id: "1671446726",
    name: "HourlyPresence",
    category: "Daily scripture & reminders",
    description:
      "A Bible verse app that delivers hourly scripture, with reminders users can set around their day.",
    contributions: [
      "Implemented notification handling and permissions for iOS and Android.",
      "Updated Firebase messaging configuration and supported mobile releases.",
    ],
    stack: ["React Native", "Firebase Cloud Messaging"],
    appStore: "https://apps.apple.com/us/app/hourlypresence-bible-verse-app/id1671446726",
    playStore: "https://play.google.com/store/apps/details?id=com.newhourlypresence.app",
    tone: "blue",
  },
  {
    id: "6798393948",
    name: "CampSwap",
    category: "Outdoor marketplace",
    description:
      "Helps campers transfer unused campsite reservations, buy and sell used gear, and share trip reports with the community.",
    appStore: "https://apps.apple.com/us/app/campswap/id6798393948",
    playStore: "https://play.google.com/store/apps/details?id=com.campswap.app",
    tone: "green",
  },
  {
    id: "my-virtual-closet",
    name: "My Virtual Closet",
    category: "Digital wardrobe",
    description:
      "A digital wardrobe for organizing clothes, saving outfits, and managing closets for family members.",
    contributions: [
      "Implemented subscription management and billing integration.",
      "Improved family closet navigation and added notification filtering.",
    ],
    stack: ["React Native", "TypeScript", "In-App Purchases"],
    playStore: "https://play.google.com/store/apps/details?id=com.myvirtualcloset.app.co",
    iosPending: true,
    tone: "yellow",
  },
];

const featuredApps = projects.flatMap(({ id, name, appStore }) =>
  appStore && ["race-tracker", "6807081223", "6798393948"].includes(id)
    ? [{ id, name: id === "6807081223" ? "AIPA" : name, appStore }]
    : [],
);

const previousExperience = [
  {
    company: "Instant Solutions Lab",
    role: "Senior Software Engineer",
    period: "Oct 2023 – Oct 2024",
    description:
      "Built production React Native features with TypeScript and Redux Toolkit. Integrated REST APIs, Firebase, authentication, notifications, and deep links.",
  },
  {
    company: "Regex Dot Private Limited",
    role: "Software Engineer (React Native / React.js)",
    period: "Feb 2023 – Oct 2023",
    description:
      "Developed mobile and web features with React Native, React.js, and JavaScript, including REST API integrations, authentication flows, forms, and state management.",
  },
  {
    company: "Strugbits",
    role: "JavaScript Developer",
    period: "Jan 2022 – Feb 2023",
    description:
      "Built React.js web interfaces, reusable components, and responsive layouts using JavaScript, HTML, and CSS. Integrated REST APIs and managed frontend state.",
  },
];

const expertise = [
  {
    title: "Mobile engineering",
    items: "React Native, TypeScript, Redux Toolkit, iOS & Android",
    detail:
      "Cross-platform implementation and maintainable mobile architecture.",
  },
  {
    title: "Web development",
    items: "React.js, Next.js, JavaScript, HTML, CSS",
    detail: "Responsive web interfaces, reusable components, and API integration.",
  },
  {
    title: "Backend & databases",
    items: "Node.js, Express.js, MongoDB, REST APIs, JWT Auth",
    detail: "Hands-on backend development and database experience alongside frontend delivery.",
  },
  {
    title: "Payments & subscriptions",
    items: "Stripe, Apple In-App Purchases, Google Play Billing",
    detail: "Marketplace payments and platform-native purchase integrations.",
  },
  {
    title: "Connected experiences",
    items: "Firebase, REST APIs, Authentication, Push Notifications",
    detail: "Messaging, authenticated flows and real-time mobile interactions.",
  },
  {
    title: "Device features & deployment",
    items: "Google Maps, Geolocation, Camera Flows, Hostinger, TestFlight",
    detail:
      "Website hosting on Hostinger, device integrations, and releases through App Store Connect and Google Play Console.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#main" aria-label="Abdul Qadeer home">
            <span className="monogram">
              AQ<span>.</span>
            </span>
            <span>Abdul Qadeer</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </nav>
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </div>
      </header>
      <AnimatedMain>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="intro">
            <p className="availability">
              <span /> Available for remote roles &amp; projects
            </p>
            <h1 id="hero-title">Abdul <span>Qadeer.</span></h1>
            <p className="role">Senior Software Engineer</p>
            <p className="hero-description">
              React Native Team Lead at OPUS GEEKS. I lead three developers
              and build apps for iOS, Android and the web.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View my work <ArrowDown size={17} />
              </a>
              <a className="button secondary" href="/resume.pdf" download="Abdul-Qadeer-Resume.pdf">
                <Download size={17} /> Download resume
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Karachi, Pakistan
              </span>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github size={15} /> GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <Showcase apps={featuredApps} />
          <div className="proof-strip">
            <div><BriefcaseBusiness /><strong>5+</strong><span>Years of experience</span></div>
            <div><Smartphone /><strong>{projects.length}</strong><span>Published apps</span></div>
            <div><Layers /><strong>{projects.filter((app) => app.appStore && app.playStore).length}</strong><span>Apps on both stores</span></div>
            <div><Users /><strong>3</strong><span>Developers led</span></div>
          </div>
        </section>
        <section
          id="projects"
          className="work-section section"
          aria-labelledby="work-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="work-title">Published mobile apps.</h2>
              </div>
              <fieldset className="filters">
                <legend className="sr-only">Filter projects by experience</legend>
                {["All apps", "Payments", "Firebase", "Maps & camera"].map((label, index) => (
                  <label key={label}>
                    <input type="radio" name="focus" value={index} defaultChecked={index === 0} />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project" key={project.id} data-stack={project.stack?.join(" ")}>
                  <a
                    className={`project-visual ${project.tone}`}
                    href={project.appStore ?? project.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.name} on ${project.appStore ? "the App Store" : "Google Play"}`}
                  >
                    <div className="visual-label">
                      <span>{project.category}</span>
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </div>
                    <Image
                      className="app-screenshot"
                      src={`/projects/${project.id}-screen.jpg`}
                      alt=""
                      width={320}
                      height={480}
                      sizes="(max-width: 360px) 280px, 320px"
                    />
                  </a>
                  <div className="project-body">
                    <div className="project-title">
                      <Image
                        src={`/projects/${project.id}-icon.jpg`}
                        alt=""
                        width={42}
                        height={42}
                      />
                      <div>
                        <h3>{project.name}</h3>
                        <p>
                          {project.appStore
                            ? project.playStore ? "iOS & Android" : "iOS"
                            : "Android"}
                        </p>
                      </div>
                    </div>
                    <p className="project-description">{project.description}</p>
                    {project.contributions && (
                      <>
                        <h4>My contribution</h4>
                        <ul className="contributions">
                          {project.contributions.map((point) => (
                            <li key={point}>
                              <Check size={15} aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {project.stack && (
                      <ul className="stack" aria-label="Technologies">
                        {project.stack.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    <div className="store-links">
                      {project.appStore && (
                        <a
                          href={project.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} on the App Store`}
                        >
                          App Store <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.playStore && (
                        <a
                          href={project.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} on Google Play`}
                        >
                          Google Play <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.iosPending && <span>iOS release pending</span>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="work-note">
              Product previews are from the official App Store and Google Play listings.
            </p>
          </div>
        </section>
        <section
          id="experience"
          className="section experience-section"
          aria-labelledby="experience-title"
        >
          <div className="container experience-layout">
            <div>
              <p className="eyebrow">Experience &amp; leadership</p>
              <h2 id="experience-title">
                Hands-on engineer.
                <br />
                Accountable team lead.
              </h2>
              <p className="section-copy">
                I combine hands-on mobile, web, and backend experience with
                team leadership. At OPUS GEEKS, I guide a React Native team from
                planning and architecture through production releases.
              </p>
              <a
                className="text-link"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View full resume <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="experience-detail">
              <p className="current-role">Current role</p>
              <h3>Team Lead React Native Engineer</h3>
              <p className="company">
                OPUS GEEKS <span>Oct 2024 – Present · Team of 3 developers</span>
              </p>
              <div className="responsibility">
                <span>01</span>
                <div>
                  <h4>Lead delivery</h4>
                  <p>
                    Break down product priorities, assign ownership and
                    coordinate execution across iOS and Android.
                  </p>
                </div>
              </div>
              <div className="responsibility">
                <span>02</span>
                <div>
                  <h4>Review &amp; mentor</h4>
                  <p>
                    Review code before merge, guide architecture and
                    implementation, and mentor developers on code quality.
                  </p>
                </div>
              </div>
              <div className="responsibility">
                <span>03</span>
                <div>
                  <h4>Own release coordination</h4>
                  <p>
                    Handle TestFlight, App Store Connect, Google Play Console
                    and production deployment workflows.
                  </p>
                </div>
              </div>
              <div className="career-history">
                <h4>Previous experience</h4>
                {previousExperience.map((job) => (
                  <article className="career-entry" key={job.company}>
                    <h3>{job.role}</h3>
                    <p className="company">
                      {job.company} <span>{job.period}</span>
                    </p>
                    <p>{job.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          id="skills"
          className="section skills-section"
          aria-labelledby="skills-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Technical expertise</p>
                <h2 id="skills-title">The stack behind the work.</h2>
              </div>
              <p>
                Mobile, web, backend, and database development.
                <br />
                From implementation to hosting and store releases.
              </p>
            </div>
            <div className="expertise-grid">
              {expertise.map((area, index) => (
                <div className="expertise" key={area.title}>
                  <span className="expertise-number">0{index + 1}</span>
                  <h3>{area.title}</h3>
                  <p className="expertise-items">{area.items}</p>
                  <p>{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <div className="container contact-layout">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Hiring or building an app?</h2>
              <p>
                Open to remote Senior Software Engineer, React Native Team Lead,
                and Full-Stack Developer roles with international teams. I also
                work with clients on new mobile apps, feature integrations,
                and iOS and Android releases.
              </p>
              <div className="contact-actions">
                <a className="button primary" href={interview}>
                  <Mail size={18} /> Discuss a role <ArrowUpRight size={18} />
                </a>
                <a className="button secondary" href={projectInquiry}>
                  Discuss a project <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <div className="contact-details">
              <a href={`mailto:${email}`}>
                <Mail size={19} />
                <span>
                  <small>Email</small>
                  {email}
                </span>
                <ArrowUpRight size={18} />
              </a>
              <a href="tel:+923131104203">
                <Phone size={19} />
                <span>
                  <small>Phone</small>+92 313-1104203
                </span>
                <ArrowUpRight size={18} />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={19} />
                <span>
                  <small>LinkedIn</small>Connect with Abdul Qadeer
                </span>
                <ArrowUpRight size={18} />
              </a>
              <a href="/resume.pdf" download="Abdul-Qadeer-Resume.pdf">
                <Download size={19} />
                <span>
                  <small>Resume</small>Abdul Qadeer / PDF
                </span>
                <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </section>
      </AnimatedMain>
      <footer className="container footer">
        <span>
          Abdul Qadeer <span className="footer-dot">/</span> Senior Software
          Engineer
        </span>
        <a href="#main">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </>
  );
}
