/**
 * ============================================================================
 * SINGLE EDITABLE PORTFOLIO CONFIGURATION
 * ============================================================================
 * Update your personal details, education milestones, skills, project links,
 * and resume path in this single file.
 *
 * Every field marked with `[PLACEHOLDER]` indicates missing personal data that
 * you should replace with your own details before deploying to production.
 */

export interface SkillItem {
  id: string;
  name: string;
  category: "Frontend" | "Programming" | "Tools";
  level: string;
  proficiency: number; // 0 - 100
  summary: string;
  highlights: string[];
  accent: string;
}

export type ProjectVisualKey =
  | "garden"
  | "stocksherpa"
  | "sipstreak"
  | "club"
  | "askyourdata";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: "Full-Stack" | "Web App" | "AI & Data" | "Hackathon";
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  visualKey: ProjectVisualKey;
  /**
   * [PLACEHOLDER] Optional path to a real screenshot in `/public/projects/...`
   * When omitted or empty, a high-resolution interactive vector UI preview is rendered.
   */
  screenshotPath?: string;
  /**
   * [PLACEHOLDER] Replace with your deployed Live Demo URL (e.g. https://your-app.vercel.app).
   * Leave empty "" to open the built-in interactive architecture & feature preview modal.
   */
  liveDemoUrl: string;
  /**
   * [PLACEHOLDER] Replace with your GitHub repository URL (e.g. https://github.com/username/repo).
   * Leave empty "" to show repository setup guidance inside the project preview modal.
   */
  githubUrl: string;
  featured?: boolean;
}

export interface EducationMilestone {
  id: string;
  period: string;
  degree: string;
  institution: string; // [PLACEHOLDER] Replace with your college / school name
  location: string; // [PLACEHOLDER] Replace with your city & state
  status: "In Progress" | "Completed" | "Certification";
  scoreLabel?: string; // [PLACEHOLDER] Optional CGPA / percentage
  description: string;
  coursework: string[];
}

export interface PortfolioConfig {
  identity: {
    /** [PLACEHOLDER] Replace with your full name */
    name: string;
    /** [PLACEHOLDER] Short brand mark for header/lanyard badge */
    monogram: string;
    /** [PLACEHOLDER] Replace with your preferred handle */
    handle: string;
    roleHeadline: string;
    degreeBadge: string;
    locationLabel: string; // [PLACEHOLDER] Replace with your city/campus
    availabilityBadge: string;
    shortIntro: string;
    /**
     * [PLACEHOLDER] Drop your PDF into `/public/resume.pdf` and keep this path,
     * or leave empty "" to open the built-in Printable Resume Drawer.
     */
    resumePdfPath: string;
    hasUploadedResumePdf: boolean;
  };
  about: {
    headlinePrefix: string;
    headlineAccent: string;
    bioParagraphs: string[];
    careerObjective: string;
    interests: string[];
    achievements: {
      metric: string;
      label: string;
      detail: string;
    }[];
  };
  contact: {
    /** [PLACEHOLDER] Replace with your real email address */
    email: string;
    /** [PLACEHOLDER] Replace with your GitHub profile URL */
    githubUrl: string;
    githubHandle: string;
    /** [PLACEHOLDER] Replace with your LinkedIn profile URL */
    linkedinUrl: string;
    linkedinHandle: string;
    responseSla: string;
  };
  skills: SkillItem[];
  projects: ProjectItem[];
  education: EducationMilestone[];
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: "Your Name", // [PLACEHOLDER] Replace with your full name (e.g. "Aarav Sharma")
    monogram: "YN", // [PLACEHOLDER] Replace with your initials (e.g. "AS")
    handle: "@your-github-handle", // [PLACEHOLDER] Replace with your handle
    roleHeadline: "Computer Science Student & Web Developer",
    degreeBadge: "B.TECH CSE — YEAR 01",
    locationLabel: "Your City, India", // [PLACEHOLDER] Replace with your city/campus
    availabilityBadge: "SYSTEM ACTIVE · OPEN TO INTERNSHIPS & HACKATHONS",
    shortIntro:
      "First-year B.Tech Computer Science & Engineering student crafting interactive 3D web interfaces, Python analytics utilities, and AI-assisted full-stack applications.",
    resumePdfPath: "/resume.pdf", // [PLACEHOLDER] Add public/resume.pdf and set hasUploadedResumePdf: true
    hasUploadedResumePdf: false,
  },
  about: {
    headlinePrefix: "Engineering interfaces with",
    headlineAccent: "precision & curiosity.",
    bioParagraphs: [
      "I am a first-year B.Tech Computer Science & Engineering student passionate about bridging clean frontend architecture with practical backend problem-solving. From interactive 3D web experiences to Python data tools, I enjoy turning real-world bottlenecks into fast, usable software.",
      "My core focus spans modern Web Development (HTML5, CSS3, JavaScript, Next.js, Three.js), Python scripting and data analysis, C programming fundamentals, and collaborative GitHub workflows.",
    ],
    careerObjective:
      "To grow as a full-stack software and AI systems engineer by shipping real-world hackathon prototypes, contributing to open-source tools, and mastering algorithms, systems design, and applied machine learning.",
    interests: [
      "Interactive 3D & WebGL",
      "Python & Data Tooling",
      "Applied AI Workflows",
      "Systems & C Fundamentals",
      "UI/UX Micro-interactions",
      "Hackathon Prototyping",
    ],
    achievements: [
      {
        metric: "05+",
        label: "Shipped Builds",
        detail: "Full-stack, hackathon & Python analytics apps",
      },
      {
        metric: "Year 1",
        label: "B.Tech CSE",
        detail: "Building strong CS & algorithmic foundations",
      },
      {
        metric: "100%",
        label: "Hands-On Focus",
        detail: "Learning by shipping accessible, tested software",
      },
    ],
  },
  contact: {
    email: "your.email@example.com", // [PLACEHOLDER] Replace with your personal/college email
    githubUrl: "https://github.com/your-username", // [PLACEHOLDER] Replace with your GitHub URL
    githubHandle: "github.com/your-username", // [PLACEHOLDER] Replace with your GitHub handle
    linkedinUrl: "https://www.linkedin.com/in/your-profile", // [PLACEHOLDER] Replace with your LinkedIn URL
    linkedinHandle: "linkedin.com/in/your-profile", // [PLACEHOLDER] Replace with your LinkedIn slug
    responseSla: "Usually responds within 24 hours",
  },
  skills: [
    {
      id: "html",
      name: "HTML5",
      category: "Frontend",
      level: "Semantic & Accessible",
      proficiency: 92,
      summary:
        "Semantic landmarks, accessible ARIA patterns, responsive media, and clean document structure.",
      highlights: ["Semantic DOM", "WCAG Landmarks", "SEO Meta"],
      accent: "#38BDF8",
    },
    {
      id: "css",
      name: "CSS3",
      category: "Frontend",
      level: "Modern Layouts & Motion",
      proficiency: 88,
      summary:
        "CSS Grid, Flexbox, Tailwind CSS, glassmorphism surfaces, responsive typography, and keyframe transitions.",
      highlights: ["Grid & Flexbox", "Tailwind CSS", "Glassmorphism"],
      accent: "#60A5FA",
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "Frontend",
      level: "ES2024 & Interactive Web",
      proficiency: 85,
      summary:
        "Async workflows, DOM state, TypeScript fundamentals, Three.js / WebGL scenes, and GSAP/Motion choreography.",
      highlights: ["ES6+ & TypeScript", "Three.js / R3F", "GSAP & Motion"],
      accent: "#3B82F6",
    },
    {
      id: "python",
      name: "Python",
      category: "Programming",
      level: "Scripting, Data & AI",
      proficiency: 86,
      summary:
        "Data parsing, statistical profiling, REST APIs, CLI automation, and foundational AI/LLM tool integration.",
      highlights: ["Data Processing", "API Backends", "AI Automation"],
      accent: "#22D3EE",
    },
    {
      id: "c-lang",
      name: "C Programming",
      category: "Programming",
      level: "Core CS Foundations",
      proficiency: 78,
      summary:
        "Pointers, memory management, arrays, structures, file I/O, and algorithmic problem solving from first principles.",
      highlights: ["Memory & Pointers", "Data Structures", "Problem Solving"],
      accent: "#818CF8",
    },
    {
      id: "git-github",
      name: "Git & GitHub",
      category: "Tools",
      level: "Version Control & CI",
      proficiency: 84,
      summary:
        "Branching strategies, pull requests, conflict resolution, issue tracking, and automated Vercel deployments.",
      highlights: ["Branch & Merge", "PR Reviews", "Vercel CI/CD"],
      accent: "#38BDF8",
    },
  ],
  projects: [
    {
      id: "stocksherpa",
      index: "01",
      title: "StockSherpa",
      tagline: "KiranaKeeper Inventory & Smart Reorder Assistant",
      category: "Hackathon",
      year: "2026",
      description:
        "Mobile-first inventory ledger and automated wholesaler reorder assistant built for local kirana stores. Features one-tap +1/-1 stock adjustments, automated low-stock alerts, profit valuation KPIs, and one-click WhatsApp purchase order dispatch.",
      highlights: [
        "One-tap stock in/out cashier guardrails preventing negative stock",
        "Automated low-stock safety threshold alerts & inventory valuation",
        "Smart Reorder Assistant generating formatted WhatsApp supplier POs",
      ],
      techStack: ["TypeScript", "HTML5", "CSS Grid", "Node.js", "Express", "SQLite"],
      visualKey: "stocksherpa",
      screenshotPath: "", // [PLACEHOLDER] Optional: "/projects/stocksherpa.png"
      liveDemoUrl: "", // [PLACEHOLDER] Add your live URL, e.g. "https://stocksherpa.vercel.app"
      githubUrl: "", // [PLACEHOLDER] Add your repo URL, e.g. "https://github.com/your-username/stocksherpa"
      featured: true,
    },
    {
      id: "ask-your-data",
      index: "02",
      title: "Ask Your Data",
      tagline: "Python CSV Intelligence Studio",
      category: "AI & Data",
      year: "2026",
      description:
        "Pure-Python analytics studio allowing users to upload any CSV file and chat with their data in plain English. Performs safe allow-listed aggregations, IQR outlier detection, interactive Chart.js visualizations, and optional LLM query planning on Vercel.",
      highlights: [
        "Zero-eval pure-Python analytics engine with quartile & IQR outlier detection",
        "Interactive bar, line, doughnut, histogram & scatter charts via Chart.js",
        "Works offline/zero-API-key via rule engine or optional Gemini/Claude/OpenAI",
      ],
      techStack: ["Python", "JavaScript", "HTML5", "CSS3", "Chart.js", "Vercel"],
      visualKey: "askyourdata",
      screenshotPath: "", // [PLACEHOLDER] Optional: "/projects/ask-your-data.png"
      liveDemoUrl: "", // [PLACEHOLDER] Add your live URL, e.g. "https://ask-your-data.vercel.app"
      githubUrl: "", // [PLACEHOLDER] Add your repo URL, e.g. "https://github.com/your-username/ask-your-data"
      featured: true,
    },
    {
      id: "community-garden-planner",
      index: "03",
      title: "Community Garden Planner",
      tagline: "Collaborative Urban Plot & Seasonal Crop Scheduler",
      category: "Web App",
      year: "2026",
      description:
        "Interactive grid-based garden layout planner helping neighborhood volunteers assign raised beds, track companion planting compatibility, schedule watering rotations, and coordinate harvest logs across seasons.",
      highlights: [
        "Visual plot-grid designer with sunlight & companion-crop indicators",
        "Shared watering & compost duty roster for community volunteers",
        "Seasonal harvest calendar with local storage persistence",
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "LocalStorage"],
      visualKey: "garden",
      screenshotPath: "", // [PLACEHOLDER] Optional: "/projects/community-garden.png"
      liveDemoUrl: "", // [PLACEHOLDER] Add your live URL
      githubUrl: "", // [PLACEHOLDER] Add your repo URL
    },
    {
      id: "sipstreak",
      index: "04",
      title: "Sipstreak",
      tagline: "Daily Hydration Streak & Habit Telemetry App",
      category: "Web App",
      year: "2026",
      description:
        "Focused hydration tracker that turns daily water intake into an engaging visual streak. Includes customizable cup presets, daily goal ring telemetry, streak heatmaps, and smart reminder intervals.",
      highlights: [
        "Animated radial progress gauge & consecutive-day streak engine",
        "Quick-log drink presets (250ml, 500ml, bottle) with undo support",
        "Weekly intake trend visualization with zero-friction mobile UX",
      ],
      techStack: ["JavaScript", "HTML5", "CSS3", "Motion", "PWA"],
      visualKey: "sipstreak",
      screenshotPath: "", // [PLACEHOLDER] Optional: "/projects/sipstreak.png"
      liveDemoUrl: "", // [PLACEHOLDER] Add your live URL
      githubUrl: "", // [PLACEHOLDER] Add your repo URL
    },
    {
      id: "club-management-system",
      index: "05",
      title: "Club Management System",
      tagline: "Campus Technical Club Member, Event & Attendance Hub",
      category: "Full-Stack",
      year: "2026",
      description:
        "Centralized portal built for college tech clubs to manage member onboarding, event registrations, attendance check-ins, and project team allocations without messy spreadsheets.",
      highlights: [
        "Role-based dashboard for coordinators and student members",
        "Event RSVP pipeline with instant attendance verification",
        "Structured member directory filterable by domain & year",
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Python", "Git & GitHub"],
      visualKey: "club",
      screenshotPath: "", // [PLACEHOLDER] Optional: "/projects/club-management.png"
      liveDemoUrl: "", // [PLACEHOLDER] Add your live URL
      githubUrl: "", // [PLACEHOLDER] Add your repo URL
    },
  ],
  education: [
    {
      id: "btech-cse",
      period: "2026 — 2030 (Expected)", // [PLACEHOLDER] Adjust graduation years if needed
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Your College / University Name", // [PLACEHOLDER] Replace with your college name
      location: "Your City, State", // [PLACEHOLDER] Replace with your college location
      status: "In Progress",
      scoreLabel: "First Year · Semester 1–2", // [PLACEHOLDER] Replace with SGPA/CGPA once available
      description:
        "Pursuing core computer science foundations while actively building full-stack web applications, participating in hackathons, and exploring Python & AI workflows.",
      coursework: [
        "Programming in C",
        "Web Technologies",
        "Engineering Mathematics",
        "Data Structures Basics",
        "Problem Solving & Logic",
      ],
    },
    {
      id: "senior-secondary",
      period: "2024 — 2026", // [PLACEHOLDER] Replace with your Class 12 years
      degree: "Senior Secondary Education (Class XII — PCM & Computer Science)",
      institution: "Your Senior Secondary School", // [PLACEHOLDER] Replace with your school name
      location: "Your City, State", // [PLACEHOLDER] Replace with your school location
      status: "Completed",
      scoreLabel: "Score: [PLACEHOLDER %]", // [PLACEHOLDER] Replace with your board percentage
      description:
        "Focused on Physics, Chemistry, Mathematics, and foundational programming concepts that sparked my interest in software engineering and web architecture.",
      coursework: [
        "Mathematics",
        "Physics",
        "Computer Science Fundamentals",
        "Python Basics",
      ],
    },
    {
      id: "self-directed-track",
      period: "2025 — Present",
      degree: "Applied Web, 3D Graphics & AI Prototyping Track",
      institution: "Hackathons, Documentation & Open Source",
      location: "Remote / Campus",
      status: "Certification",
      scoreLabel: "Continuous Learning",
      description:
        "Hands-on project-based learning across modern frontend frameworks, Three.js / WebGL scenes, Python data tooling, and cloud deployments on Vercel.",
      coursework: [
        "Three.js & WebGL",
        "Next.js & TypeScript",
        "Git & GitHub Workflows",
        "Vercel Deployment",
      ],
    },
  ],
};

export function isPlaceholderUrl(url: string | undefined): boolean {
  if (!url || !url.trim()) return true;
  const trimmed = url.trim().toLowerCase();
  return (
    trimmed.includes("your-username") ||
    trimmed.includes("your-profile") ||
    trimmed === "#"
  );
}
