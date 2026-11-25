import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchDiagram from "@/components/ArchDiagram";
import ContactActions from "@/components/ContactActions";
import ShareBar from "@/components/ShareBar";
import { Icon } from "@/components/Icons";
import { diagrams } from "@/lib/diagrams";
import { profile, projects } from "@/lib/content";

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
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-24 sm:px-8">
        <nav className="flex items-center justify-between text-sm">
          <Link href="/#projects" className="text-gray-500 transition-colors hover:text-gray-900">
            ← All projects
          </Link>
          <Link href="/" className="tracking-[0.14em] text-gray-700 uppercase hover:text-gray-950">
            {profile.name}
          </Link>
        </nav>

        <header className="mt-16 max-w-3xl">
          <p className="text-xs tracking-[0.16em] text-gray-400 uppercase">
            {p.context}
            {p.year && ` · ${p.year}`}
          </p>
          <h1 className="mt-3 text-4xl font-light tracking-tight text-gray-950 sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-xs tracking-[0.18em] text-gray-500 uppercase">{p.kicker}</p>
          <p className="mt-6 text-lg leading-relaxed font-light text-gray-700">{p.description}</p>
        </header>

        {diagrams[p.id] && <ArchDiagram id={p.id} title={p.name} diagram={diagrams[p.id]} />}

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <div>
            <h2 className="mb-4 text-xs font-medium tracking-[0.16em] text-gray-900 uppercase">Highlights</h2>
            <ul className="space-y-2.5">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3 font-light text-gray-700">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="mb-4 text-xs font-medium tracking-[0.16em] text-gray-900 uppercase">Built with</h2>
              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-600">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {p.links && (
              <div className="flex flex-wrap gap-5">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                    {l.label}
                    <Icon.arrowUpRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-gray-900" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8">
          <ShareBar url={url} text={`How ${p.name} works, drawn out box by box:`} />
        </div>

        <section className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 text-center sm:p-12">
          <h2 className="text-2xl font-light text-gray-900">Building something like this?</h2>
          <p className="mx-auto mt-3 max-w-xl font-light text-gray-600">
            I'm a Senior AI Engineer working on agentic RAG and LLM pipelines. Happy to talk through architecture, collaborations or roles.
          </p>
          <div className="mt-8">
            <ContactActions align="center" />
          </div>
        </section>

        <Link href={`/projects/${next.id}`} className="group mt-16 flex items-center justify-between border-t border-gray-200 pt-8">
          <span className="text-xs tracking-[0.16em] text-gray-400 uppercase">Next project</span>
          <span className="text-xl font-light text-gray-900 transition-colors group-hover:text-blue-700">{next.name} →</span>
        </Link>
      </div>
    </main>
  );
}
