export interface SkillGroup {
  label: string;
  items: string[];
}

export interface WorkflowStep {
  label?: string;
  detail: string;
}

export interface ArchitectureItem {
  label: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  cover: string[];
  screenshot: string;
  screenshotAlt?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  summary: string;
  stack: string[];
  problem?: string;
  premise?: string;
  workflowTitle?: string;
  workflowSummary?: string;
  workflowSteps?: WorkflowStep[];
  contribution?: string;
  technicalDetails?: string;
  screensDesigned?: string;
  architecture?: ArchitectureItem[];
  live: string;
  code: string;
  setup?: string;
}

export interface CompactProject {
  id: string;
  name: string;
  summary: string;
  screenshot?: string;
  screenshotAlt?: string;
  result?: string;
  metrics?: string;
  live?: string;
  code?: string;
}

export const profile = {
  name: "Hasini Pabba",
  role: "AI/ML Engineering Student & Full-Stack Developer",
  tagline:
    "I build full-stack applications and use AI to solve problems in search, voice, and automation.",
  bio: "I’m Hasini, pursuing B.Tech in Artificial Intelligence and Machine Learning at NIAT (Nxtwave of Innovations in Advanced Technologies), Hyderabad. My projects include a campus lost-and-found investigation board and an inventory app that reads printed expiry dates. I enjoy working across research, interface design, and application development.",
  education: {
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    institution: "NIAT (Nxtwave of Innovations in Advanced Technologies), Hyderabad",
    coursework:
      "Data Structures and Algorithms, Database Management Systems, and Probability and Statistics",
    dates: "",
    semester: "",
    gpa: "9.795",
  },
  skillGroups: [
    {
      label: "Languages",
      items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
    },
    {
      label: "Frontend",
      items: ["React", "Next.js", "Vite", "Tailwind CSS"],
    },
    {
      label: "Backend and databases",
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL"],
    },
    {
      label: "Applied AI/ML",
      items: [
        "Gemini",
        "Jev",
        "Tesseract.js",
        "Sentence-BERT",
        "FAISS",
        "LangChain",
        "logistic regression",
        "XGBoost",
      ],
    },
    {
      label: "Developer tools",
      items: ["Git", "GitHub", "Vercel"],
    },
    {
      label: "Currently learning",
      items: ["RAG", "vector databases", "AI agents"],
    },
  ] satisfies SkillGroup[],
  github: "https://github.com/hasinipabba",
  linkedin: "https://www.linkedin.com/in/hasini-pabba-28ba58349",
  email: "hasinipabba05@gmail.com",
  resume: "",
};

export const projects: FeaturedProject[] = [
  {
    id: "detective",
    name: "Lost & Found Detective",
    cover: ["LOST & FOUND", "DETECTIVE"],
    screenshot: "/detective-home.png",
    screenshotAlt:
      "Lost & Found Detective homepage showing the campus lost-and-found board",
    screenshotWidth: 1802,
    screenshotHeight: 762,
    summary:
      "An AI-assisted campus lost-and-found board that suggests possible matches, verifies ownership privately, and issues a pickup code.",
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "JSON Storage",
      "Gemini 2.5 Flash",
      "Jev",
    ],
    problem:
      "Lost and found reports often get scattered across campus group chats. Even when two reports point to the same item, the app needs a way to verify ownership while keeping distinctive clues private.",
    workflowTitle: "Case study workflow",
    workflowSteps: [
      {
        label: "Vision",
        detail:
          "Gemini 2.5 Flash extracts details such as category, color, and brand from photos and text. The app prepares a redacted public description, keeps identifying clues private, and flags potential personal information.",
      },
      {
        label: "Matching",
        detail:
          "The Matcher Agent scores found reports out of 100 using category (25), text similarity (40), campus zone proximity (20), and time gap (15). It returns the top three candidates with reasons and doubts.",
      },
      {
        label: "Verification",
        detail:
          "The app generates three questions based on private clues, accepts minor typos, and requires at least two correct answers.",
      },
      {
        label: "Fraud checks",
        detail:
          "Rule-based checks flag repeated failures for the same item, high-frequency claiming, and answers that merely repeat public details.",
      },
      {
        label: "Pickup",
        detail:
          "The app issues a six-character pickup code and a Campus Help Desk pickup window while keeping personal contact information private.",
      },
    ],
    technicalDetails:
      "Built with Next.js App Router, TypeScript, Tailwind CSS, JSON file storage, Gemini 2.5 Flash, and Jev. Jev supports match suggestions between lost and found reports, with manual found-item search available if Jev is unavailable. The demo is seeded with 12 lost reports, 12 found reports, six true pairs, and six campus zones.",
    live: "https://lost-and-found-detective-sooty.vercel.app/",
    code: "https://github.com/hasinipabba/lost-and-found-detective",
  },
  {
    id: "signal",
    name: "Last Signal",
    cover: ["LAST", "SIGNAL"],
    screenshot: "/last-signal-home.jpg",
    screenshotAlt:
      "The Last Signal interactive archive hero showing Surveyor 3 on the Moon",
    screenshotWidth: 1024,
    screenshotHeight: 452,
    summary:
      "A NASA Space Apps Challenge 2026 hackathon project — an interactive, story-driven archive of NASA's distant explorers and space hardware. My role focused on research and UI/UX design.",
    stack: ["React", "TypeScript", "Vite", "Three.js", "React Router"],
    problem:
      "Since the 1960s, NASA has left rovers, landers, and instruments across the Moon, Mars, and deep space while missions like Voyager 1 continue exploring. Their histories, discoveries, and current statuses are scattered across technical sources that can overwhelm younger audiences.",
    workflowTitle: "Experience & workflow",
    workflowSteps: [
      {
        label: "Story-driven discovery",
        detail:
          "Our team presented 41 NASA missions as accessible visual stories—explaining where each machine travelled, why it was built, what it discovered (such as Opportunity running nearly 15 years on Mars after a 90-sol target), and the legacy it left behind.",
      },
      {
        label: "Missions & archive",
        detail:
          "Visitors explore a searchable Missions menu grouped by Moon, Mars, Deep Space, and Still Exploring, or filter 33 completed/lost archive records separately from 8 active missions.",
      },
      {
        label: "3D equipment & sources",
        detail:
          "School-age space enthusiasts and learners can inspect 17 interactive Three.js equipment models alongside credited NASA photography and structured reference sources.",
      },
    ],
    contribution:
      "I contributed to research and UI/UX design for The Last Signal during NASA Space Apps Challenge 2026. The hackathon gave me hands-on experience collaborating with a team and making design decisions about how users would understand and interact with the archive.",
    screensDesigned: "",
    technicalDetails:
      "Built for NASA Space Apps Challenge 2026 as a static web archive bringing together structured mission records, a source ledger, and publicly available NASA resources and imagery.",
    architecture: [
      {
        label: "Frontend",
        detail: "React 18, TypeScript, Vite, React Router",
      },
      {
        label: "3D & Motion",
        detail: "Three.js, Lenis, CSS, SVG",
      },
      {
        label: "Content & Media",
        detail:
          "41 mission stories, 33 archive records, 8 ongoing missions, 17 3D equipment models, NASA source ledger",
      },
    ],
    live: "https://the-last-signal-kohl.vercel.app/",
    code: "https://github.com/hasinipabba/the-last-signal",
  },
  {
    id: "inventra",
    name: "Inventra",
    cover: ["INVENTRA"],
    screenshot: "/inventra-home.jpg",
    screenshotAlt:
      "Inventra AI-Powered Inventory Intelligence landing page",
    screenshotWidth: 1024,
    screenshotHeight: 441,
    summary:
      "A team hackathon project that uses barcode scanning and OCR to reduce manual inventory entry for small businesses.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "ZXing",
      "Tesseract.js",
      "Groq",
    ],
    problem:
      "Many small businesses track products in spreadsheets or paper registers. Entering batch numbers and expiry dates by hand takes time and makes shortages and expiring stock harder to spot.",
    workflowTitle: "Main workflow",
    workflowSteps: [
      {
        label: "Barcode scan",
        detail: "ZXing reads a barcode and looks up product details via the scan API.",
      },
      {
        label: "Label OCR",
        detail:
          "Tesseract.js extracts printed batch, manufacturing date, and expiry date information.",
      },
      {
        label: "Staff review",
        detail:
          "Staff review and can correct the extracted fields before saving the batch record to PostgreSQL.",
      },
    ],
    technicalDetails:
      "Our team built database-backed warehouse views (/api/warehouses) and per-product stock update flows (/api/products/[id]), while real-time cross-warehouse transfer syncing is not yet implemented end-to-end. For alerts, our team implemented rule-based automated checks for expired batches, low stock, and purchase requests alongside email/SSE push notifications and a Groq-powered chat assistant (/api/chat), while the dashboard expiry and AI prediction summary widgets currently display seeded preview data.",
    architecture: [
      {
        label: "Frontend",
        detail: "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Recharts, Framer Motion",
      },
      {
        label: "Backend & API",
        detail: "Next.js Route Handlers (app/api/*), Nodemailer, SSE push stream",
      },
      {
        label: "Database",
        detail: "PostgreSQL (@neondatabase/serverless)",
      },
      {
        label: "Scanning & OCR",
        detail: "ZXing (@zxing/browser), Tesseract.js",
      },
      {
        label: "AI & Automation",
        detail: "Groq SDK (groq-sdk), rule-based expiry, low-stock, and purchase-request checkers",
      },
    ],
    live: "https://inventra-ai-lyart.vercel.app/",
    code: "https://github.com/hasinipabba/Inventra",
    setup: "https://github.com/hasinipabba/Inventra#run-it",
  },
];

export const moreProjects: CompactProject[] = [
  {
    id: "semantic-search",
    name: "Semantic Product Search",
    summary:
      "Independent prototype using Sentence-BERT and FAISS to search Flipkart product data by meaning.",
    screenshot: "",
    screenshotAlt: "",
    result: "",
    metrics: "",
    live: "",
    code: "",
  },
  {
    id: "twitter-sentiment",
    name: "Twitter Sentiment Classification",
    summary:
      "Compared logistic regression and XGBoost using text embeddings and a confusion matrix.",
    screenshot: "",
    screenshotAlt: "",
    result: "",
    metrics: "",
    live: "",
    code: "",
  },
];
