import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DiagramBoard from "@/components/nb/DiagramBoard";
import ContactActions from "@/components/ContactActions";
import ShareBar from "@/components/ShareBar";
import { diagrams } from "@/lib/diagrams";
import { profile, projects } from "@/lib/content";
import { FILE_NAME } from "@/lib/notebook";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  const title = `${p.name}: how it works · Gaurav Shrivastav`;
  const description = p.description;
  const url = `${profile.site}/projects/${p.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${p.name}: how it works`, description, siteName: profile.name },
    twitter: { card: "summary_large_image", creator: "@gaurav_21s", title: `${p.name}: how it works`, description },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const idx = projects.findIndex((x) => x.id === id);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const url = `${profile.site}/projects/${p.id}`;

  return (
    <>
      <header className="bar">
        <div className="bar-in">
          <Link href="/" className="file">
            <i aria-hidden="true" />
            {FILE_NAME} <small>/ {p.id.replace(/-/g, "_")}</small>
          </Link>
          <Link href="/" className="btn">
            ← Back to the notebook
          </Link>
        </div>
      </header>
      <main className="pp">
        <p className="pp-kicker">
          {p.kicker} · {p.context}
          {p.year && ` · ${p.year}`}
        </p>
        <h1>{p.name}</h1>
        <p className="pp-lede">{p.description}</p>

        {diagrams[p.id] && (
          <div className="pp-board">
            <DiagramBoard id={p.id} title={p.name} />
          </div>
        )}

        <div className="pp-grid">
          <section className="card">
            <h2>highlights</h2>
            <ul className="pts">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
          <section className="card">
            <h2>built with</h2>
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.links && (
              <div className="pp-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>

        <div style={{ marginTop: 28 }}>
          <ShareBar url={url} text={`How ${p.name} works, drawn out box by box:`} />
        </div>

        <section className="card pp-cta">
          <h2>building something like this?</h2>
          <p>I&apos;m a Senior AI Engineer working on agentic RAG and LLM pipelines. Happy to talk through architecture, collaborations or roles.</p>
          <ContactActions align="center" />
        </section>

        <Link href={`/projects/${next.id}`} className="pp-next">
          <small>Next project</small>
          <span>{next.name} →</span>
        </Link>
      </main>
    </>
  );
}
