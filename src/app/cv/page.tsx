import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { aiWork, education, experience, profile, projects, skills } from "@/data/profile";

export const metadata: Metadata = { title: `CV · ${profile.name}` };

const h2 = "mt-6 mb-2 border-b border-line pb-1 text-lg font-semibold";

export default function CV() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10 text-sm leading-relaxed print:p-0">
      <div className="mb-6 flex justify-between print:hidden">
        <Link href="/" className="btn">Back</Link>
        <PrintButton />
      </div>
      <h1 className="text-3xl font-semibold">{profile.name}</h1>
      <p>{profile.title} · {profile.location} · {profile.email}</p>
      <p className="mt-3">{profile.summary}</p>
      <h2 className={h2}>Skills</h2>
      {skills.map((s) => <p key={s.group}><b>{s.group}:</b> {s.items.join(", ")}</p>)}
      <h2 className={h2}>Experience</h2>
      {experience.map((e) => (
        <div key={e.company} className="mb-3">
          <p><b>{e.role}</b>, {e.company} · {e.period}</p>
          <ul className="list-disc pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
      <h2 className={h2}>AI work</h2>
      {aiWork.map((a) => <p key={a.name}><b>{a.name}:</b> {a.text}</p>)}
      <h2 className={h2}>Projects</h2>
      {projects.map((p) => <p key={p.name}><b>{p.name}:</b> {p.text}{p.stack && ` (${p.stack.join(", ")})`}</p>)}
      <h2 className={h2}>Education</h2>
      <p>{education}</p>
    </main>
  );
}
