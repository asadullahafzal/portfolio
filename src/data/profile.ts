// Single source of truth for all site content.
// The page sections, the 3D neural hero and the "Ask my AI" bot all read from here,
// so updating a fact in this file updates it everywhere.

export const site = {
  url: "https://asadullahafzal.com",
  name: "Asadullah Afzal",
  title: "Asadullah Afzal — Full-Stack Engineer, SEO Expert & AI Educator",
  description:
    "Full-stack engineer and SEO expert building live products that ship, rank and scale — from a real-time ad network serving 40M+ verified impressions a month to AI education for 200+ learners.",
  /** Google Analytics 4 measurement ID (public; it appears in every page's HTML anyway) */
  gaMeasurementId: "G-JTPJFWWZL6",
};

export const profile = {
  name: "Asadullah Afzal",
  firstName: "Asadullah",
  roles: ["Full-Stack Engineer", "SEO Expert", "AI Educator"],
  tagline: "I build products that ship, rank, and scale.",
  summary:
    "Computer Science undergraduate at FAST-NUCES and Software Engineer + SEO Expert at Dollar Tech. I ship and operate live products across ad-tech, SEO tooling and content — from a real-time bidding ad network serving 40M+ verified impressions a month to a suite of free web tools for creators. I've also trained 200+ students and business owners to put AI to work.",
  email: "asadullahafzal840@gmail.com",
  availability: "Open to freelance projects and full-time opportunities",
  photo: "/images/asadullah-dollar-tech.jpg",
  cv: "/Asadullah_Afzal_CV.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/asadullah-afzal-4450261ba",
    github: "https://github.com/asadullahafzal",
    instagram: "https://www.instagram.com/malyk_asadullah",
    linktree: "https://linktr.ee/asadullahafzal",
  },
};

export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 40, suffix: "M+", label: "Verified ad impressions monthly" },
  { value: 970, suffix: "+", label: "Publishers on CPC Point" },
  { value: 60, suffix: "+", label: "Countries reached" },
  { value: 200, suffix: "+", label: "People trained in AI" },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "FAST-NUCES",
  schoolFull: "National University of Computer & Emerging Sciences",
  period: "In progress · Graduating 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Databases",
    "Operating Systems",
    "Web Engineering",
    "Software Engineering",
  ],
};

// `id` doubles as the neuron-cluster id in the 3D hero.
export type SkillGroup = { id: string; label: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "fullstack",
    label: "Full-Stack",
    skills: ["React", "Next.js", "Node.js", "Express", "TypeScript", "Tailwind CSS", "PHP", "REST APIs"],
  },
  {
    id: "ai",
    label: "AI & Automation",
    skills: ["ChatGPT & Claude", "Prompt Engineering", "n8n AI Agents", "Python ML", "AI Education"],
  },
  {
    id: "seo",
    label: "SEO & Growth",
    skills: ["Technical SEO", "Schema / Structured Data", "Core Web Vitals", "Keyword Research", "Search Console", "Ahrefs & SEMrush"],
  },
  {
    id: "data",
    label: "Data & Scraping",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Web Scraping", "Data Extraction"],
  },
  {
    id: "languages",
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "C++", "SQL"],
  },
  {
    id: "adtech",
    label: "Ad-Tech",
    skills: ["Real-Time Bidding", "Ad-Serving Pipelines", "CPC / CPM / CPA Models", "Google AdSense", "Invalid-Traffic Handling"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
  video?: string;
};

export const experience: Experience[] = [
  {
    role: "Software Engineer & SEO Expert",
    company: "Dollar Tech",
    period: "Present",
    points: [
      "Design and develop full-stack web applications end-to-end: front-end UI, back-end APIs, real-time dashboards and database design.",
      "Own SEO across in-house properties: technical audits, on-page optimization, keyword research, schema, sitemaps and Core Web Vitals.",
      "Ship features, resolve bugs and manage production deployments; collaborate on product direction and growth.",
    ],
  },
  {
    role: "AI Instructor",
    company: "Dollar Tech",
    period: "Present",
    points: [
      "Trained 200+ students and business owners to use AI in real work.",
      "Taught ChatGPT & Claude workflows, prompt engineering and automation with n8n AI agents.",
    ],
    video: "/videos/ai-teaching.mp4",
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Independent · via LinkedIn",
    period: "Ongoing",
    points: [
      "Deliver web applications, SEO and automation services to clients worldwide.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  url?: string;
  repo?: string;
  role?: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics?: { value: string; label: string }[];
  /** Screenshot of the live site (small WebP; a same-named .png is kept for share previews).
   *  Projects without one get a designed preview. */
  image?: string;
  /** Site temporarily down: hides the "Visit" link but keeps the project */
  offline?: boolean;
  /** Still being built: shows an "In progress" badge and labels the link as a preview */
  inProgress?: boolean;
  /** Which designed preview to show when there's no screenshot */
  preview?: "queries" | "generator" | "coaching";
  /** Long-form content for the /projects/[slug] case-study page */
  caseStudy?: {
    challenge: string;
    approach: string[];
    outcome?: string;
    /** Section titles for projects that aren't a finished solo build (defaults: "What I built", "The outcome") */
    approachTitle?: string;
    outcomeTitle?: string;
  };
};

export const featuredProjects: Project[] = [
  {
    slug: "cpc-point",
    name: "CPC Point",
    tagline: "Premium global ad network for publishers",
    url: "https://cpcpoint.com",
    role: "Full-Stack Developer",
    description:
      "A live ad-tech platform connecting publishers with global brand demand, with real-time auctions, transparent earnings and reliable payouts.",
    highlights: [
      "Real-time bidding auction resolving in ~40ms per impression",
      "One-line embed tag for publishers",
      "Publisher & advertiser dashboards with real-time reporting",
      "Transparent revenue ledger",
      "Multi-method payouts: Bank, Wise, Payoneer, USDT",
    ],
    tech: ["Full-Stack", "Real-Time Bidding", "Dashboards", "Payments"],
    metrics: [
      { value: "40M+", label: "impressions / month" },
      { value: "970+", label: "publishers" },
      { value: "$1.0M+", label: "paid to publishers" },
      { value: "~40ms", label: "per auction" },
    ],
    image: "/images/projects/cpc-point.webp",
    caseStudy: {
      challenge:
        "Publishers want an ad network that pays fairly and shows exactly what they earn. Advertisers want real audiences and to pay only for genuine clicks. Serving both sides means picking and serving the right ad for every impression in real time, without slowing down the publisher's site.",
      approach: [
        "A real-time bidding auction that picks the winning ad for each impression in around 40ms, so publisher pages stay fast.",
        "A one-line embed tag, so publishers can start earning without any technical setup.",
        "Separate publisher and advertiser dashboards with real-time reporting.",
        "A transparent revenue ledger that makes every earning traceable.",
        "Multi-method payouts (bank transfer, Wise, Payoneer and USDT) for publishers around the world.",
        "Invalid-traffic handling to keep inventory brand-safe and clicks genuine.",
      ],
      outcome:
        "CPC Point now serves 970+ publishers across 60+ countries, delivering 40M+ verified impressions a month and $1.0M+ paid out to publishers.",
    },
  },
  {
    slug: "callsense",
    name: "CallSense",
    tagline: "Real-time AI coaching for sales calls",
    url: "https://callsense.asadullahafzal.com",
    inProgress: true,
    role: "Final year project · team of 3",
    description:
      "A web app that listens to both sides of a live sales call, reads the customer's emotion and objections, and suggests what the agent could say next, grounded in the company's own sales playbook. Design and SRS defended; build in progress.",
    highlights: [
      "Two-tier AI: a fast classifier on every customer turn, an LLM only when a key moment is detected",
      "Six emotion classes plus price, timing, competitor, authority and need objections",
      "Suggestions grounded in the company's playbook, with a guardrail against invented prices or claims",
      "No install: captures the web dialer tab and the agent's mic in Chrome or Edge",
      "Post-call coaching card, built-in CRM and a manager dashboard",
    ],
    tech: ["XLM-RoBERTa", "Mistral 7B + LoRA", "RAG / pgvector", "FastAPI", "Next.js"],
    preview: "coaching",
    caseStudy: {
      challenge:
        "On a sales call an agent has a few seconds to answer a doubt, a price objection or a change in the customer's mood. New agents miss these moments, and managers can't listen to every call. Real-time coaching tools exist, but they're built and priced for large contact centres, not the small call centres and BPOs that need them most.",
      approachTitle: "How it works",
      approach: [
        "Capture: the agent shares their web dialer's browser tab (customer audio) and microphone (agent audio) once per shift, so each speaker arrives on a separate channel and no diarization model is needed.",
        "Transcribe: Deepgram streams live transcripts of both channels, and its speech and silence signal splits a shift into individual calls.",
        "Tier 1, every customer turn: a fine-tuned XLM-RoBERTa labels emotion, objection type, buying signal and call stage, with a target of 100 to 200 ms.",
        "Retrieve: multilingual-E5 embeddings in PostgreSQL with pgvector fetch playbook facts, approved rebuttals and similar past conversations.",
        "Tier 2, only when Tier 1 triggers: a LoRA-tuned Mistral 7B served on vLLM writes the suggestion and its reasoning, and a guardrail blocks any fact not found in the playbook.",
        "After the call: a coaching card within 30 seconds, a chatbot over the agent's own calls, automatic CRM logging and a suggested lead tier for the manager to confirm.",
      ],
      outcomeTitle: "Where it stands",
      outcome:
        "The proposal, design and SRS (21 use cases with full UML and data-flow diagrams) were defended in October 2026. The capture, transcription and CRM are being built now, and the AI models follow by May 2027, measured against set targets: under 2 s to a full suggestion at p95, and macro-F1 of at least 0.75 for emotion. Built at FAST-NUCES with Talha Mehmood and Ali Hassan, supervised by Dr. Muhammad Fayyaz. Next: extending it to code-switched Urdu-English calls, where almost no labelled data exists.",
    },
  },
  {
    slug: "the-dollar-tech",
    name: "The Dollar Tech",
    tagline: "Free web-tools hub for bloggers, creators & SEOs",
    url: "https://thedollartech.tech",
    role: "Built & maintain",
    description:
      "A suite of fast, no-signup browser tools with an SEO-first architecture and a companion blog on SEO and content growth.",
    highlights: [
      "Query Finder for low-competition keyword research",
      "Blog Outline Generator, Meta Tag & OG Preview, Ad Revenue (RPM) Estimator",
      "Word Counter, Slug Generator, UTM Link Builder, Case Converter and more",
      "Own site architecture, SEO structure and technical performance",
    ],
    tech: ["Next.js", "React", "Technical SEO", "Core Web Vitals"],
    image: "/images/projects/the-dollar-tech.webp",
    caseStudy: {
      challenge:
        "Bloggers and creators juggle a dozen different tools for everyday jobs like keyword research, meta tags and revenue estimates, and most of them are paid or locked behind a sign-up.",
      approach: [
        "Built a hub of fast, free browser tools that work instantly with no sign-up.",
        "Designed the site architecture and SEO structure so each tool can rank for its own search intent.",
        "Tuned technical performance and Core Web Vitals so tools load and respond instantly.",
        "Added a companion blog on SEO and content growth to bring in organic traffic.",
      ],
    },
  },
  {
    slug: "query-finder",
    name: "Query Finder",
    tagline: "Forum scraper that uncovers the questions real people are asking",
    url: "https://queryfinder.thedollartech.tech",
    role: "Built",
    description:
      "A data-scraping tool that collects real user queries from forums like Reddit, so bloggers and SEOs can find low-competition topics people are actually searching for.",
    highlights: [
      "Scrapes questions and discussions from forums like Reddit",
      "Surfaces low-competition, long-tail keyword ideas from real conversations",
      "Turns raw forum data into ready-to-write content ideas",
      "Part of the free Dollar Tech tools suite",
    ],
    tech: ["Web Scraping", "Data Extraction", "Next.js", "Keyword Research"],
    preview: "queries",
    caseStudy: {
      challenge:
        "Keyword tools show search volumes, but they miss the real questions people ask in their own words. Those questions are often the easiest topics to rank for, and they're scattered across forums like Reddit.",
      approach: [
        "Built a scraper that collects real questions and discussions from forums like Reddit.",
        "Turned the raw forum data into long-tail, low-competition keyword ideas.",
        "Presented the results as ready-to-write content ideas for bloggers and SEOs.",
        "Shipped it as part of the Dollar Tech tools suite.",
      ],
    },
  },
  {
    slug: "puns-now",
    name: "Puns Now",
    tagline: "Puns-niche content site with in-house generators",
    url: "https://punsnow.com",
    // Domain isn't resolving right now; remove this line once the site is back up
    offline: true,
    role: "Built & manage",
    description:
      "An SEO-first content site monetized with AdSense, with interactive generators that drive organic traffic.",
    highlights: [
      "Pun Generator, Name Pun Generator, Team Name Generator, Elf Name Generator",
      "Valentine's Cards Maker",
      "Content strategy across food, animal, holiday, sports and seasonal categories",
    ],
    tech: ["WordPress", "SEO", "AdSense", "Content Strategy"],
    preview: "generator",
    caseStudy: {
      challenge:
        "Content sites in a crowded niche struggle to rank and keep visitors with articles alone.",
      approach: [
        "Built interactive generators (puns, name puns, team names, elf names and Valentine's cards) that give visitors a reason to stay and come back.",
        "Set up an SEO-first WordPress architecture around clear topic categories.",
        "Planned content across food, animal, holiday, sports and seasonal pun categories to capture organic traffic.",
        "Monetized with Google AdSense.",
      ],
    },
  },
];

export const labProjects: Project[] = [
  {
    slug: "wumpus-logic-agent",
    name: "Wumpus Logic Agent",
    tagline: "Knowledge-based agent that reasons its way through the Wumpus World",
    repo: "https://github.com/asadullahafzal/wumpus-logic-agent",
    description: "A logical agent that infers safe cells from percepts using propositional reasoning.",
    highlights: [],
    tech: ["JavaScript", "Logic", "AI Agents"],
  },
  {
    slug: "dynamic-pathfinding-agent",
    name: "Dynamic Pathfinding Agent",
    tagline: "Search agent that re-plans as the world changes",
    repo: "https://github.com/asadullahafzal/Dynamic-Pathfinding-Agent",
    description: "Pathfinding with informed search that adapts when obstacles appear.",
    highlights: [],
    tech: ["Python", "Search Algorithms", "AI"],
  },
  {
    slug: "smart-campus-ai-pipeline",
    name: "Smart Campus AI Pipeline",
    tagline: "End-to-end AI pipeline for campus data",
    repo: "https://github.com/asadullahafzal/Smart-Campus-AI-pipeline",
    description: "A Python data and ML pipeline built for a smart-campus scenario.",
    highlights: [],
    tech: ["Python", "Machine Learning", "Data Pipelines"],
  },
];

export const moreBuilds: Project[] = [
  {
    slug: "multi-campus-communication",
    name: "Multi-Campus Communication System",
    tagline: "Client–server messaging across a distributed campus network",
    repo: "https://github.com/asadullahafzal/Multi-Campus-Communication-System",
    description: "",
    highlights: [],
    tech: ["C++", "Networking"],
  },
  {
    slug: "core-banking-system",
    name: "Core Banking System",
    tagline: "Accounts, transactions and ledgers",
    repo: "https://github.com/asadullahafzal/Core-Banking-System",
    description: "",
    highlights: [],
    tech: ["Databases", "Systems"],
  },
  {
    slug: "pokec-social-network",
    name: "Pokec Social Network Analysis",
    tagline: "Graph analysis on a 1.6M-user social network",
    repo: "https://github.com/asadullahafzal/Pokec-Social-Network",
    description: "",
    highlights: [],
    tech: ["C++", "Graphs", "Data Structures"],
  },
  {
    slug: "event-finder",
    name: "EventFinder",
    tagline: "Discover events near you",
    repo: "https://github.com/asadullahafzal/EventFinder",
    description: "",
    highlights: [],
    tech: ["JavaScript"],
  },
  {
    slug: "pacman-oop",
    name: "Pacman (OOP)",
    tagline: "Console Pacman built on OOP principles",
    repo: "https://github.com/asadullahafzal/Pacman-using-OOP",
    description: "",
    highlights: [],
    tech: ["C++", "OOP"],
  },
  {
    slug: "cookie-crush",
    name: "Cookie Crush",
    tagline: "Match-3 puzzle game",
    repo: "https://github.com/asadullahafzal/Cookie-Crush",
    description: "",
    highlights: [],
    tech: ["C++", "Game Logic"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#lab", label: "AI Lab" },
  { href: "/blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];
