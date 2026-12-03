// Data for the notebook home page: the project table, the attention tagline and the skills matrix.
import { projects } from "./content";

export const FILE_NAME = "gaurav_shrivastav.ipynb";

const extra: Record<string, { short: string; where: string; result: string; stack: string; href?: string }> = {
  "enterprise-rag": { short: "Enterprise RAG", where: "Work", result: "20 GB+ corpus, cited answers", stack: "LangGraph, ChromaDB, FastAPI, LLM Guard" },
  "live-rag": { short: "Live RAG", where: "Open source · 2026", result: "hybrid search + live web", stack: "LangGraph, Qdrant, Groq, Redis", href: "https://github.com/gaurav21s/live-rag" },
  deepresearch: { short: "DeepResearchAI", where: "Open source · 2025", result: "cited report in 1 to 2 min", stack: "LangGraph, GPT-4, Tavily", href: "https://deepresearch-ai.streamlit.app/" },
  "fin-analysis": { short: "Financial", where: "Work · FinTech", result: "90% field-level accuracy", stack: "Python, LLMs, FastAPI" },
  linkmatching: { short: "LinkMatching", where: "Work", result: "millions of SKUs, 95%+", stack: "Python, embeddings, LLMs" },
  tripplan: { short: "TripPlanAI", where: "Open source · 2025", result: "6 CrewAI agents", stack: "CrewAI, Flask", href: "https://github.com/gaurav21s/tripplanai" },
};

export const rows = projects.map((p) => ({ id: p.id, name: p.name, ...extra[p.id] }));
export const shortName = Object.fromEntries(rows.map((r) => [r.id, r.short])) as Record<string, string>;

/* ---------- cell 1: the tagline as an attention map ---------- */

export type Tok = [word: string, prob: number];

// Chips the tagline attends to: project id, label, one-line stat.
export const CHIPS: [string, string, string][] = [
  ["enterprise-rag", "Enterprise RAG", "20 GB+"],
  ["live-rag", "Live RAG", "live web"],
  ["deepresearch", "DeepResearchAI", "parallel agents"],
  ["fin-analysis", "Financial", "90%"],
  ["linkmatching", "LinkMatching", "95%+"],
  ["tripplan", "TripPlanAI", "6 agents"],
  ["med", "Writing", "2,600+ readers"],
];

const all = (w: number) => Object.fromEntries(CHIPS.map(([id]) => [id, w]));

// Hand-set weights: how much each word of the tagline "looks at" each project.
export const ATT: Record<string, Record<string, number>> = {
  Senior: { "enterprise-rag": 0.5, "fin-analysis": 0.5, linkmatching: 0.5 },
  AI: all(0.3),
  Engineer: all(0.3),
  Builds: all(0.4),
  build: all(0.4),
  RAG: { "enterprise-rag": 0.95, "live-rag": 0.9, deepresearch: 0.35, med: 0.45 },
  agentic: { "enterprise-rag": 0.8, "live-rag": 0.65, deepresearch: 0.7, tripplan: 0.5 },
  agents: { deepresearch: 0.85, tripplan: 0.9, "enterprise-rag": 0.55 },
  "multi-agent": { tripplan: 0.95, deepresearch: 0.8 },
  systems: { "enterprise-rag": 0.6, "fin-analysis": 0.6, linkmatching: 0.6 },
  pipelines: { linkmatching: 0.8, "fin-analysis": 0.7, deepresearch: 0.45 },
  companies: { "enterprise-rag": 0.85, "fin-analysis": 0.9, linkmatching: 0.9 },
  run: { "enterprise-rag": 0.55, "fin-analysis": 0.55, linkmatching: 0.55 },
  day: { "enterprise-rag": 0.5, "fin-analysis": 0.5, linkmatching: 0.5 },
  teach: { med: 0.95 },
  machines: all(0.3),
  read: { "enterprise-rag": 0.75, "fin-analysis": 0.8, deepresearch: 0.55 },
  "20 GB": { "enterprise-rag": 1 },
  docs: { "enterprise-rag": 0.8, "fin-analysis": 0.75 },
  cite: { "enterprise-rag": 0.8, deepresearch: 0.85, "live-rag": 0.6 },
  sources: { "enterprise-rag": 0.75, deepresearch: 0.8, "live-rag": 0.6 },
  Politely: { "enterprise-rag": 0.55, med: 0.4 },
  chai: { med: 0.6, deepresearch: 0.3 },
  evals: { "enterprise-rag": 0.6, "fin-analysis": 0.55 },
};

// Other tokens the "model" considered, shown in the tooltip.
export const ALTS: Record<string, Tok[]> = {
  build: [["ship", 0.13], ["design", 0.08]],
  RAG: [["retrieval", 0.07], ["search", 0.05]],
  agentic: [["autonomous", 0.06], ["smart", 0.02]],
  systems: [["platforms", 0.09], ["apps", 0.05]],
  "multi-agent": [["agent", 0.12], ["LLM", 0.1]],
  pipelines: [["workflows", 0.14], ["systems", 0.09]],
  companies: [["teams", 0.1], ["clients", 0.08]],
  teach: [["help", 0.18], ["train", 0.12]],
  machines: [["models", 0.21], ["computers", 0.09]],
  read: [["search", 0.16], ["parse", 0.1]],
  docs: [["files", 0.12], ["PDFs", 0.09]],
  cite: [["show", 0.14], ["name", 0.06]],
  Politely: [["Mostly", 0.19], ["Accurately", 0.15]],
  Senior: [["Lead", 0.11], ["Staff", 0.04]],
  chai: [["coffee", 0.02], ["tea", 0.11]],
  evals: [["tests", 0.2], ["vibes", 0.01]],
};

// The tagline at three temperatures; the first line whose max is >= the slider wins.
export const LINES: { max: number; toks: Tok[] }[] = [
  { max: 0.35, toks: [["Senior", 0.88], ["AI", 0.97], ["Engineer", 0.96], [".", 0.99], ["Builds", 0.71], ["RAG", 0.9], ["systems", 0.82], ["and", 0.98], ["AI", 0.9], ["agents", 0.87], [".", 0.99]] },
  { max: 0.95, toks: [["I", 0.93], ["build", 0.74], ["agentic", 0.58], ["RAG", 0.86], ["systems", 0.66], ["and", 0.95], ["multi-agent", 0.61], ["pipelines", 0.54], ["that", 0.9], ["companies", 0.69], ["run", 0.88], ["every", 0.93], ["day", 0.97], [".", 0.99]] },
  { max: 9, toks: [["I", 0.9], ["teach", 0.31], ["machines", 0.42], ["to", 0.96], ["read", 0.37], ["20 GB", 0.22], ["of", 0.95], ["company", 0.6], ["docs", 0.48], ["and", 0.9], ["cite", 0.33], ["their", 0.88], ["sources", 0.7], [".", 0.9], ["Politely", 0.12], [".", 0.99]] },
];

// After someone pours a chai, cell 1 re-runs with this line.
export const WARM: Tok[] = [["I", 0.9], ["build", 0.74], ["RAG", 0.86], ["systems", 0.66], ["on", 0.61], ["chai", 0.97], ["and", 0.95], ["agents", 0.8], ["on", 0.7], ["good", 0.4], ["evals", 0.52], [".", 0.99]];

/* ---------- cell 4: skills x projects ---------- */

export const SKILLS = ["Retrieval + RAG", "Agents + tools", "Evals + guardrails", "Document AI", "Data engineering", "Serving + APIs"];
export const MATRIX_COLS = ["enterprise-rag", "live-rag", "deepresearch", "fin-analysis", "linkmatching", "tripplan"];
export const MATRIX = [
  [1, 0.95, 0.5, 0.2, 0.3, 0.1],
  [0.8, 0.85, 0.95, 0.2, 0.1, 0.95],
  [0.85, 0.4, 0.35, 0.7, 0.6, 0.5],
  [0.6, 0.1, 0.2, 1, 0.35, 0.05],
  [0.7, 0.3, 0.2, 0.7, 1, 0.1],
  [0.8, 0.7, 0.5, 0.6, 0.4, 0.45],
];
export const WHY: Record<string, string> = {
  "0,0": "Chunking strategy, ChromaDB retrieval and a citation on every answer.",
  "0,1": "Dense + BM25 fused with RRF, a cross-encoder rerank, then the live web.",
  "1,2": "A planner plus parallel section agents, each calling web search.",
  "1,5": "Six CrewAI agents with a budget checker before the final plan.",
  "2,0": "LLM Guard on every prompt and answer; low-confidence answers are withheld.",
  "2,3": "Error analysis by document type targets the failures behind the last 10%.",
  "3,3": "Four document types into one schema, 90% field-level accuracy.",
  "4,4": "Cleaning millions of SKUs from noisy catalogs is the heart of LinkMatching.",
  "5,0": "LangGraph agents behind FastAPI, with a custom OpenWebUI front end.",
};
