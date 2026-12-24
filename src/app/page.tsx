import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { aiWork, chatDemo, education, experience, profile, projects, skills, stats } from "@/data/profile";

const nav = [["AI", "#ai"], ["Work", "#work"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal>
      <p className="text-sm font-medium text-accent">{eyebrow}</p>
      <h2 className="mt-1 mb-8 text-3xl font-semibold tracking-tight">{title}</h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-background/80 backdrop-blur">
        <nav className="wrap flex items-center justify-between gap-4 py-4 text-sm">
          <a href="#top" className="whitespace-nowrap font-semibold">{profile.name}</a>
          <div className="flex gap-4 overflow-x-auto text-muted">
            {nav.map(([label, href]) => <a key={href} href={href} className="hover:text-foreground">{label}</a>)}
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="relative">
          <div aria-hidden className="blobs">
            <div className="blob blob-a" />
            <div className="blob blob-b" />
          </div>
          <div className="wrap relative flex flex-col-reverse items-center gap-10 py-20 md:flex-row md:py-28">
            <div className="flex-1">
              <p className="rise text-muted">{profile.title} · {profile.location}</p>
              <h1 className="rise mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-6xl" style={{ animationDelay: "100ms" }}>
                I build
                <span className="rotator" aria-hidden>
                  <span>{[...profile.rotating, profile.rotating[0]].map((w, i) => <span key={i} className="gradient-text">{w}</span>)}</span>
                </span>
                <span className="sr-only"> {profile.rotating.join(", ")}</span>
                that people rely on.
              </h1>
              <p className="rise mt-5 max-w-xl text-lg text-muted" style={{ animationDelay: "200ms" }}>{profile.summary}</p>
              <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
                <a href="#work" className="btn btn-primary">View my work</a>
                <Link href="/cv" className="btn">Download CV</Link>
              </div>
            </div>
            <div className="photo-ring rise">
              <Image src="/photo.jpg" alt={profile.name} width={280} height={280} priority className="rounded-full" />
            </div>
          </div>
        </section>

        <section className="wrap grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="card">
              <p className="text-4xl font-semibold"><CountUp value={s.value} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </section>

        <section id="ai" className="wrap section">
          <Heading eyebrow="What I'm doing now" title="AI work" />
          <Reveal className="card mb-4">
            <p className="mb-3 text-xs text-muted">Example: how an agent answers</p>
            <div className="flex flex-col gap-2 text-sm">
              {chatDemo.map((m, i) => (
                <p key={i} className={`bubble bubble-${m.from}`} style={{ animationDelay: `${i * 1.2}s` }}>{m.text}</p>
              ))}
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {aiWork.map((a, i) => (
              <Reveal key={a.name} delay={(i % 2) * 100} className="h-full">
                <article className="card card-hover h-full">
                  <span className="chip chip-accent">{a.tag}</span>
                  {a.video && (
                    <video className="mt-3 aspect-video w-full rounded-lg border border-line" controls muted playsInline preload="none" poster={a.poster} aria-label={`Demo of ${a.name}`}>
                      <source src={a.video} type="video/webm" />
                    </video>
                  )}
                  <h3 className="mt-3 text-lg font-semibold">{a.name}</h3>
                  <p className="mt-2 text-muted">{a.text}</p>
                  {a.inside && <ul className="mt-3 list-disc pl-5 text-sm text-muted">{a.inside.map((t) => <li key={t}>{t}</li>)}</ul>}
                  <div className="mt-4 flex flex-wrap gap-2">{a.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="wrap section">
          <Heading eyebrow="Delivered platforms" title="Selected work" />
          <div className="grid gap-4 md:grid-cols-2">
            {projects.filter((p) => p.featured).map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 100} className="h-full">
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="shot">
                    {p.image
                      ? <Image src={p.image} alt={`${p.name} home page`} width={1000} height={625} />
                      : <span className="gradient-text" aria-hidden>{p.name}</span>}
                  </div>
                  <p className="mt-4 text-xs text-muted">{p.client}</p>
                  <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
                  <p className="mt-2 text-muted">{p.text}</p>
                  <ul className="mt-3 list-disc pl-5 text-sm text-muted">{p.inside?.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="mt-4 flex flex-wrap gap-2">{p.stack?.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="mt-auto pt-4 font-medium text-accent">{p.link.startsWith("https://github.com/") ? "View code ↗" : "Visit live site ↗"}</a>}
                </article>
              </Reveal>
            ))}
          </div>
          <ul className="mt-6 divide-y divide-line">
            {projects.filter((p) => !p.featured).map((p) => (
              <li key={p.name} className="flex flex-col gap-1 py-3 md:flex-row md:gap-4">
                <span className="w-40 font-medium">{p.name}</span>
                <span className="text-muted">{p.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="wrap section">
          <Heading eyebrow="Where I've worked" title="Experience" />
          <ol className="border-l border-line">
            {experience.map((e) => (
              <li key={e.company} className="relative pb-10 pl-6">
                <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent" />
                <Reveal>
                  <p className="text-sm text-muted">{e.period}</p>
                  <h3 className="text-lg font-semibold">{e.role}</h3>
                  <p>{e.company}</p>
                  <ul className="mt-2 list-disc pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="text-muted">{education}</p>
        </section>

        <section id="skills" className="section">
          <div className="wrap"><Heading eyebrow="Toolbox" title="Skills" /></div>
          <div className="marquee" aria-hidden>
            <div>
              {[0, 1].map((n) => skills.flatMap((s) => s.items).map((t) => <span key={n + t} className="chip">{t}</span>))}
            </div>
          </div>
          <div className="wrap mt-8 grid gap-4 md:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={(i % 3) * 80} className="card">
                <h3 className="font-semibold">{s.group}</h3>
                <p className="mt-2 text-muted">{s.items.join(" · ")}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section text-center">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight">Let&apos;s talk</h2>
            <p className="mt-2 text-muted">Have a project or a role in mind?</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn" href={profile.github}>GitHub</a>
              {profile.linkedin && <a className="btn" href={profile.linkedin}>LinkedIn</a>}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line py-6 text-center text-sm text-muted">© {profile.name}</footer>
    </>
  );
}
