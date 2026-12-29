export const email = "aq579733@gmail.com";
export const linkedin = "https://www.linkedin.com/in/abdul-qadeer-887332242/";
export const github = "https://github.com/qdr108";
export const interview = `mailto:${email}?subject=Software%20Engineering%20Opportunity%20-%20Abdul%20Qadeer`;
export const projectInquiry = `mailto:${email}?subject=Project%20Inquiry%20-%20Abdul%20Qadeer`;

export type Project = {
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
    name: "The RaceTracker",
    category: "Motorsports discovery",
    description:
      "Helps motorsports fans find tracks and racing events across the continental United States.",
    contributions: [
      "Implemented in-app subscriptions and improved the free-trial flow.",
      "Configured Android release signing and enabled R8 code shrinking.",
    ],
    stack: ["React Native", "Google Play Billing", "Android R8"],
    playStore:
      "https://play.google.com/store/apps/details?id=org.RaceTracker.co",
    appStore: "https://apps.apple.com/us/app/the-racetracker/id6809799936",
    tone: "rose",
  },
  {
    id: "6712045315",
    name: "Wedstimate",
    category: "Wedding vendor marketplace",
    description:
      "Couples compare wedding vendors by budget, explore venues and message providers.",
    contributions: [
      "Built marketplace flows with React Native and TypeScript.",
      "Integrated Stripe payments, Firebase messaging and push notifications.",
    ],
    stack: ["React Native", "TypeScript", "Stripe", "Firebase", "REST APIs"],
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
    stack: [
      "React Native",
      "TypeScript",
      "Google Cloud Translation",
      "In-App Purchases",
    ],
    appStore:
      "https://apps.apple.com/us/app/aipa-age-in-place-analysis/id6807081223",
    playStore: "https://play.google.com/store/apps/details?id=com.aipe.co",
    tone: "blue",
  },
  {
    id: "1558076083",
    name: "Jitt Entertainment",
    category: "Video contests",
    description:
      "Creators submit videos, share challenges and compete in talent contests.",
    contributions: [
      "Built competition deep links so shared links open the relevant contest.",
      "Refactored Adapty integration and improved expired-session handling.",
    ],
    stack: ["React Native", "Deep Linking", "Adapty"],
    appStore:
      "https://apps.apple.com/us/app/jitt-entertainment-contest/id1558076083",
    playStore:
      "https://play.google.com/store/apps/details?id=com.jittentertainment1",
    tone: "yellow",
  },
  {
    id: "6755741544",
    name: "Clean N Sober",
    category: "Recovery & wellness",
    description:
      "A recovery companion for tracking sober time, finding meetings and accessing daily readings.",
    contributions: [
      "Delivered mobile features with Redux Toolkit and Firebase.",
      "Integrated Apple In-App Purchases, Google Play Billing and push notifications.",
    ],
    stack: [
      "React Native",
      "Redux Toolkit",
      "Apple IAP",
      "Google Play Billing",
      "Firebase",
    ],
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
      "Drivers plan routes, explore cruises and stay in touch with other drivers on the road.",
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
      "Shoppers submit receipts to earn rewards and enter prize draws.",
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
    name: "FenceSpace",
    category: "Cross-platform mobile product",
    description:
      "A marketplace where property owners list fence space and advertisers find placements.",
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
    name: "EyeQ",
    category: "AI-powered wellness",
    description:
      "An AI wellness app that uses the phone camera to capture eye images for visual pattern insights.",
    contributions: [
      "Built sign-in with Firebase and camera capture with Vision Camera.",
      "Prepared the iOS build for App Store submission.",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Vision Camera",
      "Firebase",
      "In-App Purchases",
    ],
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
    appStore:
      "https://apps.apple.com/us/app/hourlypresence-bible-verse-app/id1671446726",
    playStore:
      "https://play.google.com/store/apps/details?id=com.newhourlypresence.app",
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
    playStore:
      "https://play.google.com/store/apps/details?id=com.myvirtualcloset.app.co",
    iosPending: true,
    tone: "yellow",
  },
];

export const previousExperience = [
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

export const title = "Senior React Native Engineer | Mobile Team Lead";
export const site = "https://abdul-qadeer-portfolio-five.vercel.app";
const studies = [
  {
    id: "race-tracker",
    slug: "the-racetracker",
    team: null,
    screens: [
      "Nearby racing events and suggested tracks",
      "Track details and event gallery",
    ],
    focus: "Free trials and Android releases",
    requirement:
      "Fans need to find racing events by location and track. The subscription experience also needs a clear way to start a free trial.",
    solution:
      "I worked on the purchase path in React Native, including Google Play Billing. I implemented subscriptions and revised the steps users follow to start a trial.",
    release:
      "I configured Android release signing and enabled R8 to shrink the code packaged for distribution. I also supported production releases and ongoing maintenance.",
  },
  {
    id: "6712045315",
    slug: "wedstimate",
    team: "My team built vendor discovery and marketplace flows for couples and vendors. We connected these screens to REST APIs and managed shared state across the marketplace, including payments and messaging.",
    screens: [
      "Wedding marketplace welcome screen",
      "Venue details with pricing and a map",
    ],
    focus: "Payments and vendor conversations",
    requirement:
      "Couples need to compare vendors within a budget, ask questions and pay. Vendors need to know when a couple reaches out.",
    solution:
      "I built marketplace screens in React Native and TypeScript. I integrated Stripe for payments and Firebase for messaging, with push notifications to alert users to new activity.",
    release:
      "I led the iOS and Android releases and worked with the team on production issues across the marketplace.",
  },
  {
    id: "1558076083",
    slug: "jitt-entertainment",
    team: null,
    screens: ["Competition sharing and promotion", "Talent contest categories"],
    focus: "Opening the right contest from a shared link",
    requirement:
      "A creator can share one competition among many. A viewer following that link needs to land on the specific contest, even when entering from outside the app.",
    solution:
      "I connected competition-specific deep links to the React Native navigation flow. Opening a shared link takes the viewer straight to the relevant contest.",
    release:
      "My maintenance work included refactoring the Adapty integration and improving how the app handles expired sessions.",
  },
  {
    id: "6755741544",
    slug: "clean-n-sober",
    team: "We built the recovery tools and the purchase and subscription management flows around them. The team integrated Firebase notifications and maintained the shared Redux Toolkit state.",
    screens: [
      "Sobriety tracker with elapsed time",
      "Recovery tools and community resources",
    ],
    focus: "Subscriptions across two stores",
    requirement:
      "People tracking their recovery need access to the app’s tools on both platforms. Each store has its own purchase system for subscriptions.",
    solution:
      "I integrated Apple In-App Purchases on iOS and Google Play Billing on Android. I used Redux Toolkit for shared state, built Firebase features and added push notifications.",
    release:
      "I led delivery on both stores and worked with the developers to resolve production issues after release.",
  },
  {
    id: "6758163806",
    slug: "eyeq",
    team: "The team connected the camera flow to the AI scanning API, presented scan results and built in-app purchase and subscription flows. We configured production API access and troubleshot releases on iOS and Android.",
    screens: ["EyeQ educational topics", "Camera scan interface"],
    focus: "From sign-in to camera capture",
    requirement:
      "The wellness experience relies on an authenticated user being able to capture an image with the phone’s camera.",
    solution:
      "I implemented authentication with Firebase and built the camera features with Vision Camera. My work covered the account and device interactions that support a scan.",
    release:
      "I prepared the iOS build for App Store submission and led the team through release and production fixes.",
  },
  {
    id: "6744337395",
    slug: "cruisimity",
    team: "My team built the interface and navigation flows around the map. We brought location features and real-time Firebase interactions together in the driving experience.",
    screens: ["Driver community welcome screen", "Custom route on a map"],
    focus: "Mapping routes and connecting drivers",
    requirement:
      "Drivers need to see their location in the context of a route and interact with other members of their driving community in real time.",
    solution:
      "I integrated Google Maps and geolocation into the React Native app. I also built Firebase features that support real-time interactions between drivers.",
    release:
      "I managed iOS releases and worked with the team to resolve issues in production.",
  },
];
export const featured = studies.map((study) => ({
  ...projects.find((p) => p.id === study.id)!,
  ...study,
  role: study.team
    ? "React Native Technical Team Lead"
    : "React Native Engineer",
}));
export type Study = (typeof featured)[number];
export const others = projects.filter(
  (p) => !studies.some((s) => s.id === p.id),
);
export const skills = [
  [
    "Mobile engineering",
    "React Native, React Native CLI, TypeScript, JavaScript, React Navigation, Redux Toolkit, iOS, Android",
  ],
  [
    "Mobile architecture",
    "Modular architecture, reusable components, state management, authentication, API integration",
  ],
  [
    "Payments and integrations",
    "Stripe, Apple In-App Purchases, Google Play Billing, Adapty, Firebase, push notifications, Google Maps, geolocation, deep linking, Vision Camera, third-party SDKs",
  ],
  [
    "Native builds and deployment",
    "Xcode, Android Studio, CocoaPods, Gradle, ADB, Android R8, signing, provisioning, TestFlight, App Store Connect, Google Play Console",
  ],
  [
    "Engineering tools",
    "Git, GitHub, VS Code, Codex for AI-assisted debugging and refactoring",
  ],
  [
    "Web and backend",
    "React.js, Next.js, Node.js, Express.js, MongoDB, REST APIs, JWT authentication",
  ],
];
