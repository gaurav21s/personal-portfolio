# gaurav21s-aiml.vercel.app

My portfolio. I'm a Senior AI Engineer working on agentic RAG, LLM pipelines and AI agents.

Live: https://gaurav21s-aiml.vercel.app

## What's in it

- A three.js point sphere in the hero. It tilts toward the pointer, and points near the cursor push outward (`components/NeuralField.tsx`).
- An architecture diagram for each project, drawn as SVG from data in `lib/diagrams.ts`. Hover or tap a box to see what it does and what it connects to (`components/ArchDiagram.tsx`).
- A skills orbit: tools on three rings, grouped from GenAI and agents on the inside to serving and tools on the outside (`components/skills/SkillsOrbit.tsx`).
- All page text lives in `lib/content.ts`.

Built with Next.js 16, React 19, Tailwind CSS 4 and three.js.

## Run it

```bash
npm install
npm run dev
```

## Deploy

```bash
npx vercel deploy --prod
```
