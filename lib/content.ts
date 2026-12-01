export const profile = {
  name: "Gaurav Shrivastav",
  title: "Senior AI Engineer",
  roles: ["Senior AI Engineer", "GenAI · RAG · Agents"],
  location: "Surat, India",
  email: "shrivastavgaurav5656@gmail.com",
  contactForm: "https://form.typeform.com/to/apzUUKK0",
  resume: "/Gaurav_Shrivastav_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/gaurav-shrivastav-gs/",
  // Booking page for calls; shown as the first contact button.
  bookingUrl: "https://topmate.io/gaurav21s",
  site: "https://gaurav21s-aiml.vercel.app",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/gaurav-shrivastav-gs/", icon: "linkedin" },
  { name: "X", href: "https://x.com/gaurav_21s", icon: "x" },
  { name: "GitHub", href: "https://github.com/gaurav21s", icon: "github" },
  { name: "Medium", href: "https://medium.com/@gaurav21s", icon: "medium" },
  { name: "Topmate", href: "https://topmate.io/gaurav21s", icon: "calendar" },
  { name: "Buy me a coffee", href: "https://coff.ee/gaurav21s", icon: "coffee" },
] as const;

export const about = {
  paragraphs: [
    "I'm a Senior AI Engineer working on Generative AI, RAG systems, LLMs and agentic AI. I take systems from a research prototype to something a company runs every day.",
    "At Santa Fe Research I design retrieval systems, autonomous agents and real-time inference for enterprise clients. That has meant an agentic RAG platform over 20 GB+ of company data, a financial analysis platform for VAT, bank, audit and credit reports, and product matching across millions of SKUs.",
    "Outside work I run experiments on agents and inference and write them up on Medium, where 2,600+ people follow along and the posts get 10K to 15K views a month.",
  ],
  interests: [
    "Agentic AI systems",
    "Enterprise RAG architectures",
    "AI infrastructure and orchestration",
    "Autonomous workflows",
    "Real-world GenAI applications",
  ],
  details: [
    { label: "Location", value: "Surat, India" },
    { label: "Experience", value: "4+ years" },
    { label: "Education", value: "B.E. Computer Science, GTU" },
    { label: "CGPA", value: "9.0 / 10" },
  ],
  highlight: "Top 15 of 103 teams, National Level RAG Challenge by NCIIPC and Startup India",
};

export const experience = [
  {
    period: "Jun 2022 – Present",
    place: "Chennai, Tamil Nadu",
    role: "Senior AI Engineer",
    company: "Santa Fe Research Pvt. Ltd.",
    summary: "Designs and ships GenAI, RAG and agent systems for enterprise clients.",
    points: [
      "Built an enterprise agentic RAG platform from scratch: custom OpenWebUI frontend, LangGraph agents behind FastAPI, ChromaDB over 20 GB+ of company data, and LLM Guard on every request.",
      "Designed an AI financial analysis platform that reads VAT, bank, audit and credit reports with about 90% accuracy.",
      "Led engineering for LinkMatching, an e-commerce product matcher at 95%+ accuracy across millions of SKUs in pet supplies, grocery and auto parts.",
      "Placed in the top 15 of 103 teams in the National Level RAG Challenge run by NCIIPC and Startup India.",
      "Built a real-time voice agent on OpenAI and Twilio for debt collection calls, and a Jira-connected task assistant that writes status updates for managers.",
    ],
  },
  {
    period: "Nov 2021 – May 2022",
    place: "Chennai, Tamil Nadu",
    role: "Machine Learning Intern",
    company: "Santa Fe Research Pvt. Ltd.",
    summary: "Multilingual Q&A chatbot, end to end.",
    points: [
      "Led planning and architecture for a chatbot that answers in 90+ languages, built on Rasa and Haystack with Wikipedia retrieval.",
      "Deployed it on AWS EC2 with an HTML/JavaScript frontend.",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  kicker: string;
  context: string;
  year: string;
  description: string;
  points: string[];
  tags: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "enterprise-rag",
    name: "Enterprise Agentic RAG",
    kicker: "Retrieval platform",
    context: "Work · Santa Fe Research",
    year: "",
    description:
      "A company-wide assistant that answers from 20 GB+ of internal documents. A LangGraph agent decides when to retrieve, what to search and when it has enough to answer. Every prompt and answer passes through LLM Guard.",
    points: [
      "Custom OpenWebUI frontend with streamed answers and source citations",
      "Offline ingestion: parse, chunk, embed, store in ChromaDB",
      "Input and output scanning for prompt injection and data leaks",
    ],
    tags: ["LangGraph", "LangChain", "ChromaDB", "FastAPI", "OpenWebUI", "LLM Guard"],
  },
  {
    id: "live-rag",
    name: "Live-Grounded RAG",
    kicker: "Hybrid RAG agent",
    context: "Open source",
    year: "2026",
    description:
      "A product advisor that fixes the stale vector store problem. Stable specs come from a local Qdrant index; prices, stock and new releases come from the live web. A tool-calling LangGraph agent picks the source per question.",
    points: [
      "Hybrid search: dense bge plus sparse BM25, fused with RRF, then a cross-encoder rerank",
      "Live grounding through the Bright Data Discover API, cached in Redis",
      "Served as a FastAPI endpoint with a Streamlit UI and a CLI",
    ],
    tags: ["LangGraph", "Qdrant", "Groq", "Qwen", "Redis", "FastAPI"],
    links: [{ label: "Source", href: "https://github.com/gaurav21s/live-rag" }],
  },
  {
    id: "deepresearch",
    name: "DeepResearchAI",
    kicker: "Research agent",
    context: "Open source",
    year: "2025",
    description:
      "Give it a topic and it plans a report, researches each section on the web in parallel and writes a structured report with sources in one to two minutes.",
    points: [
      "Planner agent writes the outline and the search queries",
      "Section agents search with Tavily and write in parallel",
      "Supabase handles sign-in and stores past reports",
    ],
    tags: ["LangGraph", "GPT-4", "Tavily", "Supabase", "Streamlit"],
    links: [
      { label: "Live app", href: "https://deepresearch-ai.streamlit.app/" },
      { label: "Source", href: "https://github.com/gaurav21s/deepresearch" },
    ],
  },
  {
    id: "fin-analysis",
    name: "Financial Analysis Platform",
    kicker: "Document AI",
    context: "Work · FinTech client",
    year: "",
    description:
      "Reads VAT returns, bank statements, audit reports and credit reports, pulls the figures into one schema, checks them against each other and turns them into an analyst-ready report.",
    points: [
      "One pipeline for four document types",
      "LLM extraction into a common schema, then rule checks",
      "About 90% accuracy",
    ],
    tags: ["Python", "LLMs", "Document parsing", "FastAPI"],
  },
  {
    id: "linkmatching",
    name: "LinkMatching",
    kicker: "Product matching",
    context: "Work · Santa Fe Research",
    year: "",
    description:
      "Finds the same product across different retailers' catalogs, even when titles, sizes and pack counts are written differently. Runs on millions of SKUs.",
    points: [
      "Led data preprocessing and engineering for the matching pipeline",
      "Normalizes titles and attributes such as brand, size and pack",
      "95%+ accuracy across 4+ verticals",
    ],
    tags: ["Python", "Embeddings", "LLMs", "Pandas", "ETL"],
  },
  {
    id: "tripplan",
    name: "TripPlanAI",
    kicker: "Multi-agent planner",
    context: "Open source",
    year: "2025",
    description:
      "Six CrewAI agents plan a trip inside your budget: one picks the city, one acts as the local expert, others plan the days, manage and check the budget, and arrange transport.",
    points: [
      "Sequential crew with a budget checker before the final plan",
      "Flask web app with a simple preferences form",
    ],
    tags: ["CrewAI", "GPT-4o mini", "Flask", "Supabase"],
    links: [{ label: "Source", href: "https://github.com/gaurav21s/tripplanai" }],
  },
];

export const moreProjects = [
  {
    name: "Mumbai Skate",
    note: "A 3D skateboarding game on one Mumbai block, with BEST buses, local trains and chai stalls. C++ and OpenGL, every model drawn in code.",
    tags: ["C++", "OpenGL", "GLUT"],
    href: "https://github.com/gaurav21s/mumbai-skate",
  },
  {
    name: "FinBooks",
    note: "Local-first invoicing for Indian small businesses: GST, TDS-aware settlement and bank matching that reads narrations. One SQLite file per business.",
    tags: ["Tauri", "React", "Rust", "SQLite"],
  },
  {
    name: "Real-time AI voice agent",
    note: "Phone agent for debt collection with live call support, on OpenAI, LiveKit and Twilio.",
    tags: ["OpenAI", "LiveKit", "Twilio"],
  },
  {
    name: "DocQA System",
    note: "Crawls a documentation site and answers questions with hybrid search and source links.",
    tags: ["Scrapy", "SQLite", "RAG"],
    href: "https://github.com/gaurav21s/DocQA-System",
  },
  {
    name: "NutriAI",
    note: "Food analysis and meal planning with several LLMs behind one chat.",
    tags: ["LangChain", "LlamaIndex", "Streamlit"],
    href: "https://nutriaiv2.streamlit.app/",
  },
  {
    name: "Multilingual chatbot",
    note: "Q&A in 90+ languages with Rasa, Haystack and Wikipedia retrieval, on AWS EC2.",
    tags: ["Rasa", "Haystack", "AWS"],
  },
];

export const writing = {
  stats: [
    { value: "2,600+", label: "Medium followers" },
    { value: "10K–15K", label: "views a month" },
  ],
  extra: "Also an author for the Packt Data Engineering newsletter.",
  posts: [
    {
      title: "Understanding vLLM: Host Your AI for 100+ Users",
      pub: "Level Up Coding",
      date: "Nov 2026",
      href: "https://levelup.gitconnected.com/understanding-vllm-host-your-ai-for-100-users-699582b5fa30",
    },
    {
      title: "How to Threat Model AI Agents That Go Rogue",
      pub: "AI Advances",
      date: "Nov 2026",
      href: "https://briefs.aiadvances.org/how-to-threat-model-ai-agents-that-go-rogue-0f8e2fd95a43",
    },
    {
      title: "Build Your Own Grok Bot. The Model Is the Easy Part.",
      pub: "Towards AI",
      date: "Nov 2026",
      href: "https://pub.towardsai.net/build-your-own-grok-bot-the-model-is-the-easy-part-e201b3d5fadf",
    },
    {
      title: "I Gave My Coding Agent Live Docs. It Wrote More Outdated Code.",
      pub: "Level Up Coding",
      date: "Oct 2026",
      href: "https://levelup.gitconnected.com/i-gave-my-coding-agent-live-docs-it-wrote-more-outdated-code-632742e70a37",
    },
    {
      title: "Don't Use Ollama in Production, Try These Inference Engines.",
      pub: "Level Up Coding",
      date: "Oct 2026",
      href: "https://levelup.gitconnected.com/dont-use-ollama-in-production-try-these-inference-engines-0b74b579f592",
    },
    {
      title: "I Gave My Agent 200 Words of Memory Instead of a Vector Database",
      pub: "Level Up Coding",
      date: "Sep 2026",
      href: "https://levelup.gitconnected.com/i-gave-my-agent-200-words-of-memory-instead-of-a-vector-database-cd35f94073a1",
    },
  ],
};

export const skills = {
  // Grouped from the inside out: what I build with most sits closest to the center.
  rings: [
    { name: "GenAI and agents", logos: ["langchain", "langgraph", "crewai", "anthropic", "ollama", "huggingface"] },
    { name: "ML and data", logos: ["python", "pytorch", "tensorflow", "scikitlearn", "pandas", "numpy", "jupyter", "qdrant"] },
    { name: "Serving and tools", logos: ["fastapi", "flask", "docker", "redis", "postgresql", "mongodb", "supabase", "streamlit", "github", "nextdotjs"] },
  ],
  names: {
    python: "Python", pytorch: "PyTorch", tensorflow: "TensorFlow", scikitlearn: "scikit-learn", pandas: "pandas",
    numpy: "NumPy", huggingface: "Hugging Face", langchain: "LangChain", langgraph: "LangGraph", crewai: "CrewAI",
    ollama: "Ollama", anthropic: "Anthropic", qdrant: "Qdrant", redis: "Redis", fastapi: "FastAPI", flask: "Flask",
    docker: "Docker", postgresql: "PostgreSQL", mongodb: "MongoDB", supabase: "Supabase", streamlit: "Streamlit",
    git: "Git", github: "GitHub", nextdotjs: "Next.js", jupyter: "Jupyter",
  } as Record<string, string>,
  groups: [
    { name: "GenAI and agents", items: ["LLM integration", "Prompt engineering", "RAG and hybrid search", "LangGraph, LangChain, LlamaIndex", "CrewAI and multi-agent systems", "MCP (Model Context Protocol)"] },
    { name: "ML and NLP", items: ["Transformers and deep learning", "NLP and conversational AI", "Embeddings and vector databases", "TensorFlow, PyTorch, scikit-learn", "Web scraping and data engineering"] },
    { name: "Backend and serving", items: ["Python, FastAPI, Flask", "REST APIs", "Docker", "Real-time inference (vLLM, Ollama)", "SQL, NoSQL, ChromaDB, Qdrant"] },
    { name: "Cloud and tools", items: ["AWS EC2", "Supabase", "Streamlit Cloud", "Vercel", "Git and GitHub"] },
  ],
};

export const openTo = [
  "AI product collaborations",
  "Technical partnerships",
  "Job opportunities",
  "Sponsored developer content",
];

export const sponsorNote =
  "For sponsored posts: 2,600+ Medium followers and 10K to 15K views a month, mostly engineers building with LLMs, RAG and agents.";
