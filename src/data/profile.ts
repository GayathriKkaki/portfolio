// All portfolio content lives here. Edit this file to update the site;
// components only read from it.

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  context?: string; // where the work was done
  summary: string;
  tags: string[];
  image?: string; // path under /public, e.g. "/projects/speechpundit.png"
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  caseStudy?: {
    overview: string;
    role?: string; // "My role" is hidden until this is filled in
    built?: string[]; // what I built myself
    features?: string[]; // what the product does
    versions?: { name: string; change: string }[]; // how it changed, oldest first
    outcome?: string[];
  };
};

export type Job = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  points: string[];
};

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  note?: string;
};

// Vercel sets this at build time. On another host, replace it with your domain.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const profile = {
  name: "Gayathri Kaki",
  role: "Lead Frontend Developer",
  tagline:
    "I build responsive web applications, dashboards and interactive maps with React, Next.js and TypeScript.",
  location: "Bengaluru, India",
  email: "gayathrikaki2015@gmail.com",
  resumeUrl: "/gayathri-kaki-resume.pdf",
  siteUrl: productionHost ? `https://${productionHost}` : "http://localhost:3000",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gayathri-kaki-78a729149" },
  ] as Link[],
  highlights: [
    { label: "Experience", value: "5+ years" },
    { label: "Focus", value: "Reusable components, dashboards, interactive maps" },
    { label: "Core stack", value: "React, Next.js, TypeScript, Redux Toolkit, GraphQL" },
    { label: "Leadership", value: "Led teams of 5 and 9, mentored interns" },
  ],
  about: [
    "I'm a lead frontend developer with more than five years of experience building web applications with React, Next.js and TypeScript. Most of my recent work has been on reusable component libraries, data-driven dashboards and interactive maps.",
    "I started out as a full stack developer, building Django APIs and MySQL schemas alongside the React frontends that used them. Along the way I've led teams of five and nine people and mentored interns, working closely with design, backend and data colleagues.",
    "I care about accessibility, performance and code other people can reuse. I also use AI coding assistants day to day for refactoring, tests and documentation.",
  ],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SCSS", "CSS Modules"],
  },
  {
    group: "Frontend",
    items: ["React", "React Hooks", "Next.js", "React Native", "Angular", "GraphQL", "Redux Toolkit", "Context API", "Vite"],
  },
  {
    group: "UI libraries",
    items: ["Ant Design", "Radix UI", "Tailwind CSS", "Bootstrap"],
  },
  {
    group: "Charts & maps",
    items: ["Chart.js", "Recharts", "Mapbox GL JS", "Leaflet"],
  },
  {
    group: "Backend & databases",
    items: ["Node.js", "Python", "Django", "Django REST Framework", "REST APIs", "MySQL", "DynamoDB"],
  },
  {
    group: "AWS",
    items: ["Lambda", "S3", "EC2", "CloudFront", "IAM"],
  },
  {
    group: "Observability",
    items: ["Grafana", "Langfuse", "OpenTelemetry"],
  },
  {
    group: "AI coding tools",
    items: ["GitHub Copilot", "Cursor", "Claude", "Claude Code", "ChatGPT", "Codex", "Gemini", "Blackbox AI", "Qwen"],
  },
  {
    group: "Testing & tools",
    items: ["Cypress", "Jest", "React Testing Library", "Git", "GitHub", "Docker", "Postman", "Hoppscotch", "Figma", "Jira"],
  },
];

// At least one project needs a caseStudy: the /projects/[slug] route must have
// a page to prerender, or the build fails.
export const projects: Project[] = [
  {
    slug: "speechpundit",
    title: "SpeechPundit",
    context: "Applines Solutions",
    summary:
      "A speaking practice platform with built-in video meetings. I led the full stack work, with a React frontend and a Django REST backend.",
    tags: ["React", "Django REST Framework", "MySQL", "React Native", "Cypress"],
    liveUrl: "https://www.speechpundit.com/",
    featured: true,
    caseStudy: {
      overview:
        "SpeechPundit was my main project at Applines Solutions. It pairs a React frontend with a Django backend, and includes video conferencing and meeting scheduling.",
      role: "I led a nine-member team across the full stack, from the database schema and APIs to the interface and automated tests. My own work was mainly on the frontend.",
      built: [
        "The React frontend and its integration with the Django backend",
        "REST APIs in Django REST Framework, covering business logic and user and application data",
        "MySQL schema design, plus query optimization to reduce processing time",
        "Video conferencing and meeting scheduling through the BigBlueButton and Zoom APIs",
        "Mobile functionality in React Native",
        "End-to-end and API test suites in Cypress to catch regressions",
      ],
    },
  },
  {
    slug: "frontend-projects",
    title: "Frontend Projects",
    context: "Personal projects",
    summary:
      "Thirteen projects in one Next.js app, including an admin dashboard, a GraphQL bookshop, a chat messenger, a map of India's power plants and notes that work offline. Choose “Continue as guest” to look around.",
    tags: ["React", "Next.js", "TypeScript", "Redux Toolkit", "GraphQL", "Jest"],
    image: "/projects/frontend-projects.jpg",
    liveUrl: "https://gayathri-frontend-projects.vercel.app",
    repoUrl: "https://github.com/GayathriKkaki/frontend-projects",
    featured: true,
  },
  {
    slug: "clem-ai",
    title: "Clem.ai",
    context: "Sustainability Economics",
    summary:
      "An energy platform that helps data centres and factories plan and buy clean power, with a chat assistant, charts, maps and PDF reports. I contributed to the frontend in React.",
    tags: ["React", "Charts", "Maps"],
    liveUrl: "https://sustainabilityeconomics.ai/CLEM.ai",
  },
  {
    slug: "sustainability-economics-website",
    title: "Sustainability Economics website",
    context: "Sustainability Economics",
    summary: "The company's public website. I contributed to the frontend.",
    tags: ["Frontend"],
    liveUrl: "https://sustainabilityeconomics.ai/",
  },
  {
    slug: "component-library",
    title: "Shared component library",
    context: "Sustainability Economics",
    summary:
      "Reusable, accessible React components used across several product lines, so teams don't rebuild the same interface twice.",
    tags: ["React", "TypeScript", "Ant Design", "Radix UI"],
  },
  {
    slug: "analytics-dashboards",
    title: "Analytics dashboards",
    context: "Sustainability Economics",
    summary:
      "Interactive dashboards that chart data from REST and GraphQL APIs, with application state managed in Redux Toolkit.",
    tags: ["Chart.js", "Recharts", "GraphQL", "Redux Toolkit"],
  },
  {
    slug: "interactive-maps",
    title: "Interactive maps",
    context: "Sustainability Economics",
    summary:
      "Map views that layer complex GeoJSON data so people can explore geographic information directly in the browser.",
    tags: ["Mapbox GL JS", "Leaflet", "GeoJSON"],
  },
  {
    slug: "llm-observability",
    title: "Monitoring and LLM observability",
    context: "Sustainability Economics",
    summary:
      "Support for Grafana dashboards and Langfuse tracing that track application health, latency and how AI features behave.",
    tags: ["Grafana", "Langfuse"],
  },
];

export const experience: Job[] = [
  {
    company: "Sustainability Economics",
    role: "Fullstack Tech Lead",
    start: "Sep 2026",
    end: "Jan 2027",
    points: [
      "Guided full-stack delivery across frontend and backend through architecture decisions, code reviews and sprint planning.",
      "Developed backend features in Node.js and responsive frontend features in React.js, Next.js and TypeScript.",
      "Delivered conversational AI interfaces and guided workflows of up to 12 steps in React.js and TypeScript, with role-based views, PDF reports and interactive charts covering 8,760 hours of data.",
      "Monitored app health, latency and LLM behavior with DevOps using OpenTelemetry, Grafana and Langfuse.",
      "Accelerated development by 1–2 days on a typical task using AI tools to debug complex issues, refactor legacy code, and write documentation and unit tests with Jest and React Testing Library.",
    ],
  },
  {
    company: "Sustainability Economics",
    role: "Lead Frontend Developer",
    start: "Mar 2024",
    end: "Aug 2026",
    points: [
      "Led a 5-member frontend team through code reviews, sprint planning, architecture decisions and hiring, partnering with design, backend and data colleagues to deliver features in Agile sprints.",
      "Structured complex application-wide state with Redux Toolkit, Context API and Custom Hooks for predictable data flow, integrating REST and GraphQL APIs, user login and real-time features with efficient querying and caching.",
      "Developed scalable, component-based React.js and TypeScript applications across 10+ projects, delivering 15+ interactive dashboards with Chart.js and Recharts, and maps of complex GeoJSON data in Mapbox GL JS and Leaflet.",
      "Built 30+ reusable, responsive, accessible React and TypeScript components from UI/UX designs within a design system using Ant Design and Radix UI, adopted across 3+ applications so teams don't rebuild the same interface.",
      "Reduced page load times and improved SEO in Next.js with SSR, SSG, code splitting, lazy loading and memoization.",
    ],
  },
  {
    company: "Applines Solutions",
    role: "Full Stack Developer",
    start: "Sep 2021",
    end: "Feb 2024",
    points: [
      "Directed a 9-member team building SpeechPundit, from database and APIs to interface and automated tests, with a primary focus on the React.js frontend, and mentored interns joining the team.",
      "Created React.js and TypeScript screens across all 5 main sections of SpeechPundit (Dashboard, Speech Lab, Analytics, Activity and Grammar Challenge), with real-time features and video meetings through BigBlueButton and Zoom.",
      "Implemented 4 SpeechPundit features: speech recording, progress charts, role-based views and subscription payments.",
      "Produced frontend features across 5+ projects, including SpeechPundit, Applines' cross-platform mobile application in React Native and web applications in Angular.",
      "Automated 150+ end-to-end and API tests in Cypress, covering both frontend and backend, to prevent regressions.",
      "Engineered 30+ secure, scalable REST API endpoints with Django REST Framework, along with frontend and backend login, business logic, CRUD operations, MySQL schemas and optimized queries that reduced latency.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "RGUKT IIIT Nuzvid",
    degree: "B.Tech in Computer Science",
    start: "2017",
    end: "2021",
    note: "GPA 8.4",
  },
  {
    school: "Secondary School Certificate",
    degree: "10th standard",
    start: "2015",
    end: "2016",
    note: "GPA 9.7",
  },
];

export const certifications: string[] = [];

// Suggested questions in the "Ask" section. These answers are shown as written,
// without calling the AI, so keep them in step with the content above.
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What is Gayathri's experience with React and Next.js?",
    answer:
      "Gayathri has more than five years of experience with React. At Sustainability Economics, that has included a shared component library used across several product lines, and Next.js pages with server-side rendering and static generation. Before that, Gayathri built the React frontend for SpeechPundit at Applines Solutions.",
  },
  {
    question: "Tell me about the SpeechPundit project",
    answer:
      "SpeechPundit is a speaking practice platform. Gayathri led the nine-member team that built it at Applines Solutions, with a React frontend and a Django REST backend. The work also covered MySQL, video meetings through BigBlueButton and Zoom, React Native and Cypress tests. There's a full case study in the Projects section.",
  },
  {
    question: "Has Gayathri led a team?",
    answer:
      "Yes. Gayathri leads a five-member frontend team at Sustainability Economics, and led a nine-member team building SpeechPundit at Applines Solutions, where they also helped train interns.",
  },
  {
    question: "Has Gayathri worked with maps or data visualization?",
    answer:
      "Yes, both at Sustainability Economics. Gayathri built interactive dashboards with Chart.js and Recharts, and map views with Mapbox GL JS and Leaflet that layer complex GeoJSON data.",
  },
  {
    question: "What backend skills does Gayathri have?",
    answer:
      "Gayathri worked as a full stack developer for about two and a half years, building REST APIs with Django REST Framework, designing MySQL schemas and optimizing queries. Other backend skills include Node.js, Python, DynamoDB and AWS services such as Lambda, S3 and EC2.",
  },
  {
    question: "How can I contact Gayathri?",
    answer: `Email is the best way: ${profile.email}. You can also reach Gayathri on LinkedIn, linked in the Contact section.`,
  },
];
