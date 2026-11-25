export type NodeKind = "io" | "svc" | "agent" | "store" | "guard" | "ext" | "model";

export type DNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  sub?: string;
  kind: NodeKind;
  detail: string;
};

export type Side = "l" | "r" | "t" | "b";

export type DEdge = {
  from: `${string}.${Side}`;
  to: `${string}.${Side}`;
  label?: string;
  via?: number; // y for t/b detours, x for l/r elbows
  dashed?: boolean;
  both?: boolean;
};

export type DGroup = { x: number; y: number; w: number; h: number; label: string };

export type Diagram = {
  width: number;
  height: number;
  summary: string;
  nodes: DNode[];
  edges: DEdge[];
  groups?: DGroup[];
};

export const diagrams: Record<string, Diagram> = {
  "enterprise-rag": {
    width: 960,
    height: 380,
    summary:
      "Online path along the top: every question passes an input scan, the agent retrieves as many times as it needs, and the answer is scanned again before it streams back. Ingestion runs offline along the bottom.",
    groups: [{ x: 8, y: 262, w: 640, h: 108, label: "Offline ingestion" }],
    nodes: [
      { id: "ui", x: 20, y: 60, w: 140, label: "OpenWebUI", sub: "custom chat UI", kind: "io", detail: "A customised OpenWebUI front end. Answers stream back with citations to the source documents." },
      { id: "api", x: 195, y: 60, w: 120, label: "FastAPI", sub: "REST gateway", kind: "svc", detail: "REST API between the UI and the agent. Handles auth, sessions and streaming." },
      { id: "gin", x: 350, y: 60, w: 130, label: "LLM Guard", sub: "input scan", kind: "guard", detail: "Scans each prompt for injection attempts, secrets and personal data before the agent sees it." },
      { id: "agent", x: 515, y: 60, w: 150, label: "LangGraph agent", sub: "plan · retrieve · answer", kind: "agent", detail: "Decides whether to retrieve, rewrites the query, and loops back for more context until it can answer." },
      { id: "llm", x: 700, y: 60, w: 110, label: "LLM", sub: "generation", kind: "model", detail: "Writes the answer from the retrieved passages only." },
      { id: "gout", x: 845, y: 60, w: 100, label: "LLM Guard", sub: "output scan", kind: "guard", detail: "Checks the answer for leaked data and policy issues before it goes back to the user." },
      { id: "ret", x: 515, y: 172, w: 150, label: "Retriever tool", sub: "search + rerank", kind: "svc", detail: "Metadata filters plus vector search, then reranking of the top passages." },
      { id: "db", x: 700, y: 168, w: 110, h: 64, label: "ChromaDB", sub: "20 GB+ indexed", kind: "store", detail: "Vector store holding embeddings of more than 20 GB of company documents." },
      { id: "src", x: 20, y: 296, w: 160, label: "Company data", sub: "docs, PDFs, sheets", kind: "io", detail: "Internal documents of many formats, more than 20 GB in total." },
      { id: "chunk", x: 215, y: 296, w: 140, label: "Parse + chunk", sub: "per file type", kind: "svc", detail: "Parses each format and splits it into chunks that keep headings and metadata." },
      { id: "emb", x: 390, y: 296, w: 120, label: "Embed", sub: "batch jobs", kind: "model", detail: "Embeds chunks in batches and writes them to ChromaDB." },
    ],
    edges: [
      { from: "ui.r", to: "api.l" },
      { from: "api.r", to: "gin.l" },
      { from: "gin.r", to: "agent.l" },
      { from: "agent.r", to: "llm.l" },
      { from: "llm.r", to: "gout.l" },
      { from: "gout.t", to: "ui.t", via: 30, label: "streamed answer + sources", dashed: true },
      { from: "agent.b", to: "ret.t", both: true },
      { from: "ret.r", to: "db.l", both: true },
      { from: "src.r", to: "chunk.l" },
      { from: "chunk.r", to: "emb.l" },
      { from: "emb.r", to: "db.b" },
    ],
  },

  "live-rag": {
    width: 960,
    height: 340,
    summary:
      "The agent calls tools in a loop. Questions about stable facts go to the local hybrid index; anything about price, stock or recent news goes to the live web.",
    nodes: [
      { id: "q", x: 20, y: 140, w: 130, label: "User question", sub: "CLI · API · UI", kind: "io", detail: "Comes in from the CLI, a FastAPI /ask endpoint or the Streamlit UI." },
      { id: "agent", x: 200, y: 140, w: 170, label: "LangGraph agent", sub: "Groq · Qwen, tool calling", kind: "agent", detail: "A StateGraph with an agent node and a tools node. It loops until the model returns a final answer." },
      { id: "kb", x: 430, y: 40, w: 170, label: "search_knowledge_base", sub: "stable facts", kind: "svc", detail: "Tool for specs and facts that don't change." },
      { id: "web", x: 430, y: 240, w: 170, label: "search_live_web", sub: "time-sensitive", kind: "svc", detail: "Tool for prices, stock, deals and new releases." },
      { id: "hyb", x: 650, y: 40, w: 150, label: "Dense + BM25", sub: "bge + sparse, RRF", kind: "model", detail: "Dense bge embeddings and sparse BM25 run together and are fused with reciprocal rank fusion." },
      { id: "qd", x: 840, y: 32, w: 100, h: 64, label: "Qdrant", sub: "local index", kind: "store", detail: "Embedded Qdrant store on local disk." },
      { id: "rr", x: 650, y: 140, w: 150, label: "Cross-encoder", sub: "rerank top-k", kind: "model", detail: "Reranks the fused results so the agent sees the best few passages." },
      { id: "bd", x: 650, y: 240, w: 150, label: "Bright Data", sub: "Discover API", kind: "ext", detail: "Intent-ranked live web results, returned as markdown." },
      { id: "cache", x: 840, y: 240, w: 100, label: "Redis", sub: "query cache", kind: "store", detail: "Caches live queries across restarts; falls back to memory if Redis is down." },
    ],
    edges: [
      { from: "q.r", to: "agent.l", both: true },
      { from: "agent.r", to: "kb.l", via: 400 },
      { from: "agent.r", to: "web.l", via: 400 },
      { from: "kb.r", to: "hyb.l" },
      { from: "hyb.r", to: "qd.l", both: true },
      { from: "hyb.b", to: "rr.t" },
      { from: "web.r", to: "bd.l" },
      { from: "bd.r", to: "cache.l", both: true },
      { from: "rr.l", to: "agent.r", label: "passages back to agent", dashed: true, via: 400 },
    ],
  },

  deepresearch: {
    width: 960,
    height: 340,
    summary:
      "A planner turns the topic into an outline and search queries. Section agents research and write in parallel, then a final pass stitches the report together.",
    nodes: [
      { id: "topic", x: 20, y: 120, w: 120, label: "Topic", sub: "+ report style", kind: "io", detail: "The user gives a topic and, optionally, the structure they want." },
      { id: "plan", x: 175, y: 120, w: 140, label: "Planner", sub: "GPT-4", kind: "agent", detail: "Runs a few searches to understand the topic, then writes the outline and decides which sections need research." },
      { id: "outline", x: 350, y: 120, w: 130, label: "Outline", sub: "sections + queries", kind: "svc", detail: "Structured plan: section titles, what each covers, and its search queries." },
      { id: "s1", x: 530, y: 30, w: 150, label: "Section agent", sub: "search → write", kind: "agent", detail: "Each section agent searches, reads and writes its own section. They run in parallel." },
      { id: "s2", x: 530, y: 120, w: 150, label: "Section agent", sub: "search → write", kind: "agent", detail: "Each section agent searches, reads and writes its own section. They run in parallel." },
      { id: "s3", x: 530, y: 210, w: 150, label: "Section agent", sub: "search → write", kind: "agent", detail: "Each section agent searches, reads and writes its own section. They run in parallel." },
      { id: "tav", x: 530, y: 290, w: 150, h: 40, label: "Tavily search", kind: "ext", detail: "Real-time web search API used by every section agent." },
      { id: "comp", x: 730, y: 120, w: 110, label: "Compiler", sub: "intro + conclusion", kind: "model", detail: "Writes the intro and conclusion from the finished sections and assembles the report." },
      { id: "sb", x: 870, y: 112, w: 80, h: 64, label: "Supabase", sub: "auth + reports", kind: "store", detail: "Handles sign-in and keeps every finished report." },
    ],
    edges: [
      { from: "topic.r", to: "plan.l" },
      { from: "plan.r", to: "outline.l" },
      { from: "outline.r", to: "s1.l", via: 505 },
      { from: "outline.r", to: "s2.l" },
      { from: "outline.r", to: "s3.l", via: 505 },
      { from: "s1.r", to: "comp.l", via: 705 },
      { from: "s2.r", to: "comp.l" },
      { from: "s3.r", to: "comp.l", via: 705 },
      { from: "s3.b", to: "tav.t", both: true, dashed: true },
      { from: "comp.r", to: "sb.l" },
    ],
  },

  "fin-analysis": {
    width: 960,
    height: 300,
    summary:
      "Simplified view. Four kinds of financial documents go through one pipeline: parse, extract into a common schema, check, then analyse.",
    nodes: [
      { id: "vat", x: 20, y: 20, w: 150, h: 44, label: "VAT returns", kind: "io", detail: "One of four supported document types." },
      { id: "bank", x: 20, y: 82, w: 150, h: 44, label: "Bank statements", kind: "io", detail: "One of four supported document types." },
      { id: "audit", x: 20, y: 144, w: 150, h: 44, label: "Audit reports", kind: "io", detail: "One of four supported document types." },
      { id: "credit", x: 20, y: 206, w: 150, h: 44, label: "Credit reports", kind: "io", detail: "One of four supported document types." },
      { id: "parse", x: 230, y: 108, w: 130, label: "Parse", sub: "text + tables", kind: "svc", detail: "Gets text and tables out of each document." },
      { id: "ext", x: 400, y: 108, w: 150, label: "LLM extraction", sub: "into one schema", kind: "agent", detail: "Maps each document's figures into a common schema." },
      { id: "chk", x: 590, y: 108, w: 140, label: "Rule checks", sub: "totals, consistency", kind: "guard", detail: "Checks that extracted numbers add up before they are used." },
      { id: "an", x: 770, y: 108, w: 170, label: "Analysis + report", sub: "~90% accuracy", kind: "model", detail: "Turns the checked figures into the analysis report for the client." },
    ],
    edges: [
      { from: "vat.r", to: "parse.l", via: 200 },
      { from: "bank.r", to: "parse.l", via: 200 },
      { from: "audit.r", to: "parse.l", via: 200 },
      { from: "credit.r", to: "parse.l", via: 200 },
      { from: "parse.r", to: "ext.l" },
      { from: "ext.r", to: "chk.l" },
      { from: "chk.r", to: "an.l" },
      { from: "chk.b", to: "ext.b", via: 220, label: "fix and re-extract", dashed: true },
    ],
  },

  linkmatching: {
    width: 960,
    height: 290,
    summary:
      "Simplified view. Catalogs from different retailers are cleaned and broken into attributes, likely pairs are found, then scored into matches.",
    nodes: [
      { id: "a", x: 20, y: 50, w: 140, label: "Retailer A", sub: "catalog", kind: "io", detail: "Product catalog from one store." },
      { id: "b", x: 20, y: 170, w: 140, label: "Retailer B", sub: "catalog", kind: "io", detail: "Product catalog from another store." },
      { id: "norm", x: 210, y: 110, w: 140, label: "Preprocess", sub: "clean + normalise", kind: "svc", detail: "Cleans titles, units and categories so both sides read the same way." },
      { id: "attr", x: 390, y: 110, w: 150, label: "Attributes", sub: "brand · size · pack", kind: "agent", detail: "Pulls out the attributes that decide a match, such as brand, size and pack count." },
      { id: "cand", x: 580, y: 110, w: 150, label: "Candidates", sub: "likely pairs", kind: "svc", detail: "Narrows millions of SKUs down to likely pairs before scoring." },
      { id: "score", x: 770, y: 110, w: 170, label: "Matched SKUs", sub: "95%+ accuracy", kind: "model", detail: "Final matches across pet supplies, grocery, auto parts and more." },
    ],
    edges: [
      { from: "a.r", to: "norm.l", via: 185 },
      { from: "b.r", to: "norm.l", via: 185 },
      { from: "norm.r", to: "attr.l" },
      { from: "attr.r", to: "cand.l" },
      { from: "cand.r", to: "score.l" },
    ],
  },

  tripplan: {
    width: 960,
    height: 300,
    summary:
      "Six CrewAI agents work in sequence. The budget checker reviews the plan before the transport agent finishes it.",
    groups: [{ x: 340, y: 24, w: 470, h: 256, label: "CrewAI crew" }],
    nodes: [
      { id: "user", x: 20, y: 124, w: 130, label: "Preferences", sub: "dates · budget", kind: "io", detail: "Where you want to go, dates, interests and budget." },
      { id: "flask", x: 185, y: 124, w: 120, label: "Flask app", sub: "web form", kind: "svc", detail: "Collects preferences and runs the crew." },
      { id: "city", x: 360, y: 60, w: 135, label: "City selector", sub: "budget fit", kind: "agent", detail: "Picks the destination that fits the budget and preferences." },
      { id: "local", x: 510, y: 60, w: 135, label: "Local expert", sub: "what to see", kind: "agent", detail: "Adds places, food and local tips." },
      { id: "plan", x: 660, y: 60, w: 135, label: "Trip planner", sub: "day by day", kind: "agent", detail: "Turns it into a day-by-day itinerary." },
      { id: "bm", x: 360, y: 190, w: 135, label: "Budget manager", sub: "allocations", kind: "agent", detail: "Splits the budget across stays, food and activities." },
      { id: "bc", x: 510, y: 190, w: 135, label: "Budget checker", sub: "verify totals", kind: "guard", detail: "Checks the plan stays inside the budget." },
      { id: "tr", x: 660, y: 190, w: 135, label: "Transport", sub: "getting around", kind: "agent", detail: "Adds flights, trains and local transport." },
      { id: "out", x: 845, y: 124, w: 100, label: "Itinerary", sub: "in budget", kind: "io", detail: "The final plan, shown in the web app." },
    ],
    edges: [
      { from: "user.r", to: "flask.l" },
      { from: "flask.r", to: "city.l", via: 330 },
      { from: "city.r", to: "local.l" },
      { from: "local.r", to: "plan.l" },
      { from: "plan.b", to: "bm.t", via: 150 },
      { from: "bm.r", to: "bc.l" },
      { from: "bc.r", to: "tr.l" },
      { from: "tr.r", to: "out.l", via: 825 },
    ],
  },
};
