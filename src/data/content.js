export const site = {
  url: "https://gozdegurler.vercel.app/",
  name: "Gözde Gürler",
  initials: "GG",
  role: "Product, Engineering & Operations",
  areas: ["AI Solutions", "Process Improvement", "E-commerce, Fintech & EdTech"],
  summary:
    "I started in e-commerce operations at ÇiçekSepeti and eBay, helping sellers get their products online. I then built banking software at Intertech and AI-assisted learning tools at Workintech. Today, I bring product thinking and hands-on engineering together, from understanding a user’s problem to building and testing a solution.",
  photo: "/images/gozde-gurler.webp",
  location: "Istanbul, Turkey",
};

export const links = {
  twin: "https://digital-twin-gn2f.onrender.com/",
  github: "https://github.com/GzdeGrlr",
  linkedin: "https://www.linkedin.com/in/gozde-gurler/",
  email: "gzde.gurler@gmail.com",
};

export const navItems = [
  { id: "intro", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export const experience = [
  {
    company: "Workintech",
    role: "Full Stack Developer",
    period: "Feb 2025 – July 2026",
    location: "Istanbul",
    bullets: [
      "Contributed to NextGen, an EdTech platform supporting end-to-end learning journeys — lessons, live classes, practice modules, progress tracking, and project-based learning.",
      "Built n8n automation workflows for internal processes, AI-driven content generation, student follow-up, and learning quality operations.",
      "Designed AI-assisted personalized learning workflows using student performance data, lesson scores, and cohort benchmarks.",
      "Created SQL-based data pipelines and dashboards that turned learning data into actionable insights for education and operations teams.",
      "Led the iyzico payment integration for course purchases.",
      "Integrated external tools and APIs — Typeform, Pipedrive, Slack — to improve communication flows, CRM visibility, and operational efficiency.",
      "Set up and implemented Playwright-based UAT automation tests for critical user journeys, improving release readiness and helping detect regressions earlier in the development process.",
      "Took ownership of landing page development, focusing on performance, responsiveness, user experience, and conversion-oriented improvements.",
    ],
    tech: ["TypeScript", "React", "Next.js", "Node.js", "SQL", "n8n", "Looker Studio", "Playwright"],
  },
  {
    company: "Intertech (Information Technology and Marketing Inc.)",
    role: "Software Engineer",
    period: "May 2023 – Dec 2024",
    location: "Istanbul",
    bullets: [
      "Developed and improved features for a Legal Tracking System used by bank employees to manage legal cases.",
      "Collaborated with stakeholders to translate business requirements into scalable technical solutions.",
      "Improved system performance through SQL query optimization and backend enhancements.",
      "Participated in Agile development cycles including sprint planning and delivery.",
    ],
    tech: [".NET", "Entity Framework", "React", "SQL Server", "OOP", "Docker", "Elastic Search", "TFS"],
  },
  {
    company: "GittiGidiyor.com / eBay",
    role: "Listing Quality & Integration Specialist",
    period: "Jun 2021 – Aug 2022",
    location: "Istanbul",
    bullets: [
      "Worked cross-functionally with product, engineering, and business teams to improve seller and customer experience in a large-scale marketplace.",
      "Contributed to improving seller experience by identifying and prioritizing recurring issues.",
      "Led stakeholder communication and resolved seller-side integration and listing issues.",
      "Contributed to process improvements by analyzing user feedback and recurring platform problems.",
    ],
    tech: ["Stakeholder Management", "Marketplace Operations"],
  },
  {
    company: "CicekSepeti.com",
    role: "Business Development, Quality & Audit Assistant",
    period: "Oct 2020 – Jun 2021",
    location: "Istanbul",
    bullets: [
      "Detected filter and product-related errors to fix on the website.",
      "Worked closely with the Loraflora.com Mexico team, helping them resolve product troubles.",
      "Mentored newly-hired teammates as part of The Buddy Program.",
    ],
    tech: ["Quality Assurance", "Process Improvement"],
  },
];

export const skillGroups = [
  {
    title: "Product",
    items: [
      "Product Development",
      "Feature Prioritization",
      "User Journey Analysis",
      "Digital Marketing",
      "Search Engine Optimization (SEO)",
      "Generative Engine Optimization (GEO)",
      "Conversion Optimization",
      "Stakeholder Management",
      "Agile / Scrum",
    ],
  },
  {
    title: "AI & Automation",
    items: [
      "LLM-Powered Features",
      "Claude API & Tool Calling",
      "LLM Evals",
      "Prompt Engineering",
      "n8n",
      "Zapier",
      "Claude Code",
      "Windsurf",
      "Codex",
    ],
  },
  {
    title: "Data",
    items: [
      "SQL (MySQL, SQL Server)",
      "Data Analysis",
      "KPI Tracking",
      "Ad Performance Analysis",
      "Conversion Analysis",
      "Looker Studio",
      "Power BI",
      "QlikSense",
      "A/B Testing",
    ],
  },
  {
    title: "Engineering",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "React Native / Expo",
      "Node.js",
      ".NET",
      "REST APIs",
      "Playwright (E2E / UAT)",
      "Unit Testing (Jest, Vitest)",
    ],
  },
];

export const projects = [
  {
    id: "pmdeck",
    title: "PMDeck",
    categories: ["Web", "AI"],
    description:
      "PMDeck turns meeting notes and customer feedback into editable product requirements, user stories, and QA test cases.",
    decision:
      "I let visitors compare four drafts from one sample meeting before signing in, so they can judge the results without sharing private notes.",
    images: [
      { src: "/images/pmdeck-desktop.webp", alt: "PMDeck showing a meeting transcript alongside a draft product requirements document" },
      { src: "/images/pmdeck-qa.webp", alt: "Three QA test cases generated from a discussion about sharing dashboards" },
      { src: "/images/pmdeck-mobile.webp", alt: "PMDeck’s document templates and sample transcript on mobile" },
      { src: "/images/pmdeck-acceptance-criteria.webp", alt: "Acceptance criteria for dashboard access, permissions, and revoked links" },
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI"],
    repo: "https://github.com/GzdeGrlr/pmdeck",
    live: "https://pmdeck.vercel.app/",
    liveLabel: "Live demo",
  },
  {
    id: "kelime-molasi",
    title: "Kelime Molası",
    categories: ["Mobile"],
    applicationCategory: "GameApplication",
    description:
      "Kelime Molası is a Turkish word search game for short breaks, with 150 levels across 15 themes. Players can save their progress on their iPhone.",
    decision:
      "I added a two-tap option for players who find swiping difficult. Tapping the first and last letters selects the whole word.",
    images: [
      { src: "/images/kelime-molasi-Game.webp", alt: "A coffee-themed Turkish word search with three words found" },
      { src: "/images/kelime-molasi-Themes.webp", alt: "Theme choices including coffee, rain, books and the seaside" },
      { src: "/images/kelime-molasi-Home.webp", alt: "Kelime Molası home screen showing reading theme progress" },
      { src: "/images/kelime-molasi-LevelComplete.webp", alt: "Completed level in Kelime Molası" },
      { src: "/images/kelime-molasi-Collection.webp", alt: "Collection of unlocked theme cards" },
    ],
    tech: ["Swift", "SwiftUI", "Firebase", "StoreKit", "Google AdMob"],
    live: "https://apps.apple.com/tr/app/kelime-molas%C4%B1/id6811361865",
    liveLabel: "App Store",
  },
  {
    id: "fitloop",
    title: "Fitloop Ad Performance",
    categories: ["AI"],
    description:
      "Fitloop pairs an ad dashboard with a Claude-powered AI agent. Both use the same metrics, covered by 167 unit tests. The demo uses simulated Meta and TikTok data.",
    decision:
      "I linked each answer to the dashboard view behind it so marketers can check the numbers before changing a campaign budget.",
    images: [{ src: "/images/FitloopAdPerformance.webp", alt: "Fitloop dashboard with campaign spend, revenue and conversion metrics" }],
    tech: ["AI Agent", "Claude API", "Tool Calling", "Next.js", "TypeScript"],
    repo: "https://github.com/GzdeGrlr/fitloop-ad-performance",
    live: "https://fitloop-ad-performance.vercel.app",
    liveLabel: "Live demo",
  },
  {
    id: "vardiya-kazanc",
    title: "Vardiya Kazanç",
    categories: ["Mobile"],
    applicationCategory: "FinanceApplication",
    description:
      "Vardiya Kazanç helps couriers track shifts, deliveries, tips, and expenses on their iPhone. Their earnings records stay on the device.",
    decision:
      "I put net hourly pay alongside daily totals so couriers can compare shifts of different lengths after accounting for fuel and other costs.",
    images: [
      { src: "/images/vardiya-01-bugun.webp", alt: "Vardiya Kazanç home screen with daily net earnings and an earnings goal" },
      { src: "/images/vardiya-05-aktif.webp", alt: "Active courier shift with controls to record deliveries, tips, and expenses" },
      { src: "/images/vardiya-02-istatistik.webp", alt: "Weekly net earnings, time worked, and deliveries over the past seven days" },
      { src: "/images/vardiya-03-gecmis.webp", alt: "Shift history filters for date, delivery platform, and vehicle" },
      { src: "/images/vardiya-06-bitir-ozet.webp", alt: "End-of-shift form for mileage, bonuses, tips, and other earnings" },
    ],
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "StoreKit"],
    live: "https://apps.apple.com/tr/app/vardiya-kazan%C3%A7/id6809516757",
    liveLabel: "App Store",
  },
];

export const education = [
  {
    school: "Boğaziçi University",
    degree: "B.A. in Philosophy",
    period: "2014 – 2020",
  },
  {
    school: "Istanbul University",
    degree: "Associate Degree in Computer Programming",
    period: "2022 – 2024",
  },
  {
    school: "Workintech",
    degree: "Full Stack Web Development Program",
    period: "2022 – 2023",
  },
];
