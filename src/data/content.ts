// ✏️  EDIT THIS FILE to update the whole site. Items marked [TODO] are placeholders.

export type Section = { title: string; body: string };
export type Project = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  status?: string;
  sections: Section[]; // shown on the project's detail page
};
export type Job = { role: string; company: string; period: string; bullets: string[] };
export type Post = { slug: string; title: string; date: string; summary: string; body: string[] };

export const profile = {
  name: "Narendra Reddy Molakala",
  role: "Software Engineer",
  headline: "I build AI agents, cloud pipelines and developer tools that people actually use.",
  location: "Anantapur, Andhra Pradesh, India · Open to relocation",
  email: "narendra9737406@gmail.com",
  github: "https://github.com/NarendraReddy077",
  linkedin: "https://linkedin.com/in/narendra-reddy-molakala",
  resumeUrl: "/Narendra Reddy_Resume.pdf",
  photo: "/photo.png",
  about: [
    "Software Engineer with a broad, hands-on stack across AI, cloud and full-stack development.",
    "I'm adaptable across domains, from agentic AI pipelines to developer tooling to cloud infrastructure, with a genuine curiosity for solving unfamiliar problems and shipping things people use.",
    "[TODO] Add one personal sentence about what you want to build next.",
  ],
  facts: [
    { label: "Education", value: "B.Tech CSE, RGUKT RK Valley (2023–2027), GPA 8.8/10" },
    { label: "Experience", value: "Software Engineer Intern, Siemens Limited, Mumbai" },
    { label: "Recognition", value: "Siemens Scholar, selected among 300 students across India" },
  ],
};

export const projects: Project[] = [
  {
    slug: "yt-intelligence",
    title: "YT Intelligence",
    summary:
      "A multi-agent AI system that turns YouTube videos into structured, interactive knowledge using LLMs and RAG.",
    highlights: ["Summarization", "Timestamp navigation", "Question answering over the video"],
    stack: ["Python", "FastAPI", "LangChain", "Ollama", "ChromaDB", "React.js", "SQLAlchemy"],
    github: "https://github.com/NarendraReddy077", // [TODO] exact repo URL
    sections: [
      { title: "The problem", body: "[TODO] Why long videos are hard to skim, and who this helps." },
      { title: "How it works", body: "[TODO] Describe the agents (e.g. transcript, summarizer, Q&A) and the RAG flow with ChromaDB. Add an architecture diagram." },
      { title: "Challenges", body: "[TODO] One or two hard problems you solved, for example chunking transcripts or keeping timestamps aligned." },
      { title: "What I learned", body: "[TODO]" },
    ],
  },
  {
    slug: "triggnews",
    title: "TriggNews: Daily Trending News",
    summary:
      "A serverless AWS news pipeline that sends twice-daily Telegram broadcasts across 5 categories.",
    highlights: [
      "Deduplication and trending-score engine ranking 30+ articles per cycle",
      "Lambda, EventBridge, DynamoDB, S3 and CloudFront",
      "Fully automated GitHub Actions CI/CD deployment",
    ],
    stack: ["Python", "AWS CDK", "FastAPI", "DynamoDB", "EventBridge", "S3", "CloudFront"],
    github: "https://github.com/NarendraReddy077", // [TODO] exact repo URL
    sections: [
      { title: "The problem", body: "[TODO] What you wanted to read daily and why existing options fell short." },
      { title: "Architecture", body: "[TODO] Walk through the flow: EventBridge schedule → Lambda → DynamoDB → Telegram. Add a diagram." },
      { title: "Ranking and deduplication", body: "[TODO] Explain the trending score and how duplicates are detected." },
      { title: "What I learned", body: "[TODO]" },
    ],
  },
  {
    slug: "commitsynth",
    title: "CommitSynth",
    summary:
      "A VS Code extension, live on the Marketplace, that generates AI commit messages and PR descriptions from your changes.",
    highlights: [
      "Multi-provider LLM routing (Anthropic, OpenRouter)",
      "Secure credential handling with VS Code SecretStorage",
      "Published on the VS Code Marketplace",
    ],
    stack: ["TypeScript", "VS Code Extension API", "Anthropic API", "OpenRouter"],
    github: "https://github.com/NarendraReddy077", // [TODO] exact repo URL
    demo: "https://marketplace.visualstudio.com/", // [TODO] your Marketplace listing URL
    status: "Live on the Marketplace",
    sections: [
      { title: "The problem", body: "[TODO] Why writing good commit messages and PR descriptions is tedious." },
      { title: "How it works", body: "[TODO] Staged diff → prompt → provider router → message. Add a GIF of the extension in use." },
      { title: "Design decisions", body: "[TODO] Why multi-provider routing, and how API keys are stored safely." },
      { title: "What I learned", body: "[TODO] Publishing and maintaining a Marketplace extension." },
    ],
  },
  {
    slug: "sankey-platform",
    title: "Sankey Diagram Platform",
    summary:
      "A self-serve web platform for creating fully customizable Sankey diagrams across different domains, built during my Siemens internship.",
    highlights: ["Customizable for any domain", "Live and shareable"],
    stack: ["[TODO] confirm stack"],
    demo: "https://sankeyji.vercel.app",
    sections: [
      { title: "The problem", body: "[TODO] What made existing Sankey tools hard to use." },
      { title: "Features", body: "[TODO] List the customization options, with screenshots." },
      { title: "What I learned", body: "[TODO]" },
    ],
  },
];

export const experience: Job[] = [
  {
    role: "Software Engineer Intern",
    company: "Siemens Limited, Mumbai",
    period: "May 2026 – October 2026", // [TODO] update if your internship was extended
    bullets: [
      "Engineered an AI agent pipeline (LangGraph, LangChain, tool calling) that diagnoses BMS equipment faults end to end, collapsing a 5-step manual workflow into one automated sequence and cutting unnecessary equipment runtime and energy cost by up to 80% per incident.",
      "Automated rental calculation workflows, reducing manual Excel work by about 90%.",
      "Developed a RealTwin pipeline automating DWG-to-DXF conversion and Snowflake metadata integration, achieving 100% matching across 29 rooms.",
      "Prototyped a smart parking system using YOLO, BoT-SORT, OpenCV and OCR to track vehicles, read license plates, count entries and exits, and keep real-time occupancy records.",
      "Tuned an autoencoder-based anomaly detection model for industrial chillers, reducing false positives, and deployed it through a real-time Streamlit dashboard.",
      "Built a self-serve platform (sankeyji.vercel.app) for creating fully customizable Sankey diagrams.",
    ],
  },
  {
    role: "B.Tech, Computer Science and Engineering",
    company: "RGUKT RK Valley",
    period: "2023 – 2027",
    bullets: [
      "GPA 8.8/10",
      "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Python", "C", "Java", "TypeScript", "JavaScript"] },
  { group: "Frontend", items: ["React.js", "HTML", "CSS"] },
  { group: "Backend", items: ["FastAPI", "Flask", "REST API development"] },
  { group: "AI & ML", items: ["LangChain", "LangGraph", "TensorFlow", "PyTorch", "RAG", "LLMs", "NLP", "Generative AI"] },
  { group: "Cloud & DevOps", items: ["AWS", "Docker", "Git", "GitHub", "GitHub Actions", "CI/CD", "Postman"] },
  { group: "Databases", items: ["SQL", "MySQL", "Vector databases", "Supabase", "DynamoDB"] },
  { group: "Data & visualization", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI"] },
];

export const achievements = [
  "Selected as a Siemens Scholar among 300 students across India",
  "IBM Data Analyst Professional Certificate",
  "Participated in the ET Gen AI Hackathon",
];

// Dummy posts: replace the text, add more entries, newest first.
export const posts: Post[] = [
  {
    slug: "agent-that-diagnoses-equipment-faults",
    title: "Building an AI agent that diagnoses equipment faults",
    date: "2026-11-30",
    summary: "[TODO] How a 5-step manual troubleshooting workflow became one automated sequence.",
    body: [
      "[TODO] Start with the problem: what the manual workflow looked like.",
      "[TODO] Explain the agent design: tools, state and how the graph decides the next step.",
      "[TODO] Share what worked, what didn't, and the result.",
    ],
  },
  {
    slug: "publishing-a-vs-code-extension",
    title: "What I learned publishing a VS Code extension",
    date: "2026-11-29",
    summary: "[TODO] From idea to Marketplace listing: packaging, secrets and provider routing.",
    body: [
      "[TODO] Why you built it.",
      "[TODO] Handling API keys safely with SecretStorage.",
      "[TODO] Publishing steps and mistakes to avoid.",
    ],
  },
];
