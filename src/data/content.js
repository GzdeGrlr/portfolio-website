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
    id: "kelime-molasi",
    title: "Kelime Molası",
    category: "Mobile",
    description:
      "I built a Turkish word search game for short breaks. Players can swipe or tap to find words across 150 levels in 15 themes, with progress saved on their iPhone.",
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
    category: "AI",
    description:
      "I built a Claude-powered AI agent that compares Meta and TikTok campaigns and links its answers to the dashboard. Both use the same metrics, covered by 167 unit tests. The demo runs on simulated ad data.",
    images: [{ src: "/images/FitloopAdPerformance.webp", alt: "Fitloop dashboard with campaign spend, revenue and conversion metrics" }],
    tech: ["AI Agent", "Claude API", "Tool Calling", "Next.js", "TypeScript"],
    repo: "https://github.com/GzdeGrlr/fitloop-ad-performance",
    live: "https://fitloop-ad-performance.vercel.app",
    liveLabel: "Live demo",
  },
  {
    id: "learning-assistant",
    title: "Personalized Learning Assistant",
    category: "AI",
    description:
      "I designed an AI assistant that uses student performance data to recommend what to study next and create individual study plans.",
    images: [{ src: "/images/AI-Learning-Assistant.webp", alt: "Learning assistant start screen with separate teacher and student views" }],
    tech: ["Claude Artifact", "Data Analysis", "Automation"],
    live: "https://claude.ai/public/artifacts/56c31e5a-74ae-40b6-8180-6c7dd4e11a6c",
    liveLabel: "View demo",
  },
  {
    id: "give-it-a-laugh",
    title: "Give it a laugh!",
    category: "Web",
    description:
      "A small React app for finding and saving jokes. I used Redux to manage requests to a public jokes API and keep track of favorites.",
    images: [{ src: "/images/random-jokes.webp", alt: "A cat joke with controls to save it or fetch another joke" }],
    tech: ["React", "Redux", "Router", "Axios"],
    repo: "https://github.com/GzdeGrlr/give-it-a-laugh",
    live: "https://give-it-a-laugh.vercel.app/",
    liveLabel: "Live app",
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
