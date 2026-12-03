import Link from "next/link";
import { profile, socials, writing } from "@/lib/content";
import { rows } from "@/lib/notebook";
import { Bar, Cell, Cm, Fn, NotebookProvider, Num, Str } from "@/components/nb/Notebook";
import { BrandIcon } from "@/components/nb/BrandIcon";
import Hero from "@/components/nb/Hero";
import Tagline, { TaglineSrc } from "@/components/nb/Tagline";
import DiagramCell, { DiagramSrc } from "@/components/nb/DiagramCell";
import { Matrix, RagPlot, Timeline } from "@/components/nb/Charts";
import Chai from "@/components/nb/Chai";

const HIRE_LINKS = socials.filter((s) => ["linkedin", "github", "medium", "coffee"].includes(s.icon));

export default function Home() {
  return (
    <NotebookProvider>
      <Bar />
      <main className="nb">
        <Hero />

        <Cell
          n={1}
          src={<TaglineSrc />}
          note={
            <div className="note side" style={{ right: -190, top: 4 }} aria-hidden="true">
              slide me!
              <br />
              <span className="note-sm">
                0 = boring
                <br />
                1.3 = honest
              </span>
            </div>
          }
        >
          <Tagline />
        </Cell>

        <Cell
          n={2}
          src={
            <>
              g.<Fn>projects</Fn>().<Fn>sort_values</Fn>(<Str>&quot;impact&quot;</Str>, ascending=False)
            </>
          }
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th />
                  <th>name</th>
                  <th>where</th>
                  <th>result</th>
                  <th>stack</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.id}>
                    <td>{i}</td>
                    <td>
                      <Link href={`/projects/${r.id}`}>{r.name}</Link>
                      {r.href && (
                        <a className="ext" href={r.href} target="_blank" rel="noreferrer" aria-label={`${r.name}, ${r.href.includes("github.com") ? "source code" : "live app"}`}>
                          ↗
                        </a>
                      )}
                    </td>
                    <td>{r.where}</td>
                    <td>{r.result}</td>
                    <td className="wrap">{r.stack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Cell>

        <Cell
          n={3}
          src={<DiagramSrc />}
          note={
            <div className="note side" style={{ right: -170, top: 120 }} aria-hidden="true">
              hover the boxes,
              <br />I circle them :)
            </div>
          }
        >
          <DiagramCell />
        </Cell>

        <Cell
          n={4}
          src={
            <>
              g.<Fn>attention</Fn>(skills, projects) <Cm># darker = more attention</Cm>
            </>
          }
        >
          <Matrix />
        </Cell>

        <Cell
          n={5}
          src={
            <>
              g.<Fn>plot</Fn>(<Str>&quot;national_rag_challenge&quot;</Str>)
            </>
          }
        >
          <RagPlot />
        </Cell>

        <Cell
          n={6}
          src={
            <>
              g.<Fn>experience</Fn>()
            </>
          }
        >
          <Timeline />
        </Cell>

        <Cell
          n={7}
          src={
            <>
              g.<Fn>writing</Fn>(latest=<Num>5</Num>) <Cm># {writing.stats[0].value} readers on Medium</Cm>
            </>
          }
        >
          <ul className="posts">
            {writing.posts.slice(0, 5).map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noreferrer">
                  <b>{p.title}</b>
                  <small>
                    {p.pub} · {p.date}
                  </small>
                </a>
              </li>
            ))}
          </ul>
        </Cell>

        <Cell
          n={8}
          src={
            <>
              g.<Fn>hire</Fn>()
            </>
          }
        >
          <div className="hire">
            <pre>
              {"<Ready>  open_to = ["}
              {["AI products", "partnerships", "roles", "sponsored posts"].map((t, i) => (
                <span key={t}>
                  {i ? ", " : ""}
                  <span className="s">&quot;{t}&quot;</span>
                </span>
              ))}
              {"]\n         email   = "}
              <a className="s" href={`mailto:${profile.email}`}>
                &quot;{profile.email}&quot;
              </a>
            </pre>
            <div className="row">
              <a className="p" href={profile.bookingUrl} target="_blank" rel="noreferrer">
                Book a call on Topmate
              </a>
              {HIRE_LINKS.map((s) => (
                <a key={s.icon} className={s.icon === "coffee" ? undefined : "has-ico"} href={s.href} target="_blank" rel="noreferrer">
                  <BrandIcon name={s.icon} />
                  {s.name}
                </a>
              ))}
              <a href={profile.resume} target="_blank" rel="noreferrer" download>
                Resume (PDF)
              </a>
            </div>
          </div>
        </Cell>
      </main>
      <footer className="foot">
        <p>
          {profile.name} · {profile.location} · drawn with rough.js, kept awake by chai
        </p>
      </footer>
      <Chai />
    </NotebookProvider>
  );
}
