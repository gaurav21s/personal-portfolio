import Link from "next/link";
import ArchDiagram from "./ArchDiagram";
import ContactActions from "./ContactActions";
import SkillsOrbit from "./skills/SkillsOrbit";
import { Icon } from "./Icons";
import { diagrams } from "@/lib/diagrams";
import { about, experience, moreProjects, openTo, profile, projects, skills, socials, sponsorNote, writing } from "@/lib/content";

function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-16 text-center">
      <h2 className="mb-6 text-3xl font-light text-gray-900 md:text-4xl">{title}</h2>
      <div className="mx-auto h-px w-12 bg-gray-300" />
      {intro && <p className="mx-auto mt-5 max-w-2xl leading-relaxed font-light text-gray-600">{intro}</p>}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-5 text-xs font-medium tracking-[0.16em] text-gray-900 uppercase">{children}</h3>;
}

export function About() {
  return (
    <section id="about" className="relative scroll-mt-8 overflow-hidden bg-white px-6 py-28 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="About" />
        <div className="grid gap-14 md:grid-cols-[1.5fr_1fr] md:gap-20">
          <div className="space-y-6 text-[17px] leading-relaxed font-light text-gray-700">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-[15px] text-gray-700">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
              {about.highlight}
            </p>
          </div>
          <div className="space-y-10">
            <div>
              <Label>Interested in</Label>
              <ul className="space-y-2.5 text-gray-600">
                {about.interests.map((i) => (
                  <li key={i} className="font-light">{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Details</Label>
              <dl className="divide-y divide-gray-100 text-[15px]">
                {about.details.map((d) => (
                  <div key={d.label} className="flex justify-between gap-6 py-2.5">
                    <dt className="font-light text-gray-500">{d.label}</dt>
                    <dd className="text-right text-gray-900">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-8 bg-gray-50 px-6 py-28 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Experience" />
        <ol className="space-y-16">
          {experience.map((e) => (
            <li key={e.role} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-12">
              <div className="text-sm font-light text-gray-500">
                <p className="tabular-nums">{e.period}</p>
                <p>{e.place}</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900">{e.role}</h3>
                <p className="mt-1 text-gray-700">{e.company}</p>
                <p className="mt-3 font-light text-gray-500">{e.summary}</p>
                <ul className="mt-5 space-y-3">
                  {e.points.map((p) => (
                    <li key={p.slice(0, 30)} className="flex gap-3 leading-relaxed font-light text-gray-700">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-8 bg-white px-6 py-28 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Skills" />
        <div className="mb-20">
          <SkillsOrbit />
        </div>
        <div className="grid gap-12 sm:grid-cols-2">
          {skills.groups.map((g) => (
            <div key={g.name}>
              <Label>{g.name}</Label>
              <ul className="space-y-2.5">
                {g.items.map((i) => (
                  <li key={i} className="flex gap-3 font-light text-gray-600">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-8 bg-gray-50 px-6 py-28 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Projects"
          intro="Each project has its architecture drawn out. Hover or tap any box in a diagram to see what that part does."
        />
        <div className="space-y-24">
          {projects.map((p, idx) => (
            <article key={p.id} id={p.id} className="scroll-mt-16">
              <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-14">
                <div>
                  <p className="text-xs tracking-[0.16em] text-gray-400 uppercase tabular-nums">
                    {String(idx + 1).padStart(2, "0")} · {p.context}
                    {p.year && ` · ${p.year}`}
                  </p>
                  <h3 className="mt-3 text-2xl font-medium text-gray-900">
                    <Link href={`/projects/${p.id}`} className="hover:text-blue-700">{p.name}</Link>
                  </h3>
                  <p className="mt-1 text-xs tracking-[0.18em] text-gray-500 uppercase">{p.kicker}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-600">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-5">
                    <Link href={`/projects/${p.id}`} className="group inline-flex items-center gap-1.5 text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                      Full page and share
                      <Icon.arrowUpRight className="h-3.5 w-3.5 text-gray-400 transition group-hover:text-gray-900" />
                    </Link>
                    {p.links?.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                          {l.label}
                          <Icon.arrowUpRight className="h-3.5 w-3.5 text-gray-400 transition group-hover:text-gray-900" />
                        </a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="leading-relaxed font-light text-gray-700">{p.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3 font-light text-gray-600">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {diagrams[p.id] && <ArchDiagram id={p.id} title={p.name} diagram={diagrams[p.id]} />}
            </article>
          ))}
        </div>

        <div className="mt-28">
          <h3 className="mb-8 text-center text-xs font-medium tracking-[0.16em] text-gray-900 uppercase">More things I've built</h3>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((m) => {
              const body = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-medium text-gray-900">{m.name}</h4>
                    {m.href ? (
                      <Icon.arrowUpRight className="mt-1 h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-gray-900" />
                    ) : (
                      <span className="shrink-0 text-[11px] tracking-wide text-gray-400 uppercase">Private</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed font-light text-gray-600">{m.note}</p>
                  <p className="mt-4 text-xs text-gray-400">{m.tags.join(" · ")}</p>
                </>
              );
              return (
                <li key={m.name} className="bg-white">
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noreferrer" className="group block h-full p-6 transition-colors hover:bg-gray-50">
                      {body}
                    </a>
                  ) : (
                    <div className="h-full p-6">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-8 bg-white px-6 py-28 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Writing" intro="I write about RAG pipelines, AI agents, inference and running AI in production. Most posts are experiments with real numbers." />
        <div className="mb-12 flex flex-wrap items-end justify-center gap-x-14 gap-y-6 text-center">
          {writing.stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-light text-gray-900 tabular-nums">{s.value}</p>
              <p className="mt-1 text-sm font-light text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {writing.posts.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noreferrer" className="group grid gap-1 py-5 sm:grid-cols-[110px_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="text-sm font-light text-gray-400 tabular-nums">{p.date}</span>
                <span className="text-gray-900 transition-colors group-hover:text-blue-700">{p.title}</span>
                <span className="flex items-center gap-1.5 text-sm font-light text-gray-500">
                  {p.pub}
                  <Icon.arrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:text-gray-700" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <a href="https://medium.com/@gaurav21s" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-2.5 text-sm text-gray-800 transition hover:border-gray-800">
            All posts on Medium
            <Icon.arrowUpRight className="h-3.5 w-3.5" />
          </a>
          <p className="text-sm font-light text-gray-500">{writing.extra}</p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const rows = [
    { icon: Icon.mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Icon.pin, label: "Location", value: profile.location },
  ];
  return (
    <section id="contact" className="relative scroll-mt-8 overflow-hidden bg-gray-50 px-6 pt-28 pb-12 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Contact" />
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <h3 className="mb-4 text-lg font-medium text-gray-900">Let's talk</h3>
            <p className="mb-8 leading-relaxed font-light text-gray-600">
              If you're building something with agents or RAG, need a second pair of eyes on an AI system, or want a technical post written, send me a note.
            </p>
            <ul className="space-y-6">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-4">
                  <r.icon className="mt-1 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="mb-0.5 text-sm font-light text-gray-500">{r.label}</p>
                    {r.href ? (
                      <a href={r.href} className="text-gray-900 hover:text-gray-600">{r.value}</a>
                    ) : (
                      <p className="text-gray-900">{r.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex gap-5">
              {socials.map((s) => {
                const I = Icon[s.icon];
                return (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="text-gray-400 transition-colors hover:text-gray-800">
                    <I className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <Label>Open to</Label>
            <ul className="mb-10 space-y-2.5">
              {openTo.map((o) => (
                <li key={o} className="flex gap-3 font-light text-gray-700">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
            <ContactActions />
            <a
              href={profile.resume}
              download
              className="mt-5 inline-flex items-center gap-2 text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
            >
              <Icon.download className="h-4 w-4 text-gray-500" />
              Download my resume (PDF)
            </a>
            <p className="mt-6 max-w-md text-sm leading-relaxed font-light text-gray-500">{sponsorNote}</p>
          </div>
        </div>
        <footer className="mt-28 border-t border-gray-200 pt-8 text-center text-sm font-light text-gray-500">
          © {new Date().getFullYear()} Gaurav Shrivastav
        </footer>
      </div>
    </section>
  );
}
