import { Link, useParams } from "react-router-dom";
import { projects } from "../data/content";

export default function ProjectPage() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <Missing what="project" back="/#projects" />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="mx-auto max-w-3xl px-6 py-14">
      <Link to="/#projects" className="text-sm text-muted hover:text-ink">Back to projects</Link>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">{p.title}</h1>
      {p.status && <p className="mt-1 text-sm text-muted">{p.status}</p>}
      <p className="mt-4 text-lg text-muted">{p.summary}</p>
      <div className="mt-5 flex gap-5 text-sm font-semibold text-accent">
        {p.github && <a href={p.github} target="_blank" className="hover:underline">Source code</a>}
        {p.demo && <a href={p.demo} target="_blank" className="hover:underline">Live demo</a>}
      </div>
      <p className="mt-6 text-sm text-muted">Built with {p.stack.join(", ")}</p>
      <ul className="mt-6 list-disc space-y-1 pl-5 marker:text-accent">
        {p.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      {p.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-xl font-bold">{s.title}</h2>
          <p className="mt-2 max-w-xl leading-relaxed">{s.body}</p>
        </section>
      ))}
      <Link to={`/projects/${next.slug}`} className="mt-14 block border-t border-line pt-6 text-sm font-semibold text-accent hover:underline">
        Next project: {next.title}
      </Link>
    </article>
  );
}

export function Missing({ what, back }: { what: string; back: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-2xl font-bold">That {what} doesn't exist</h1>
      <Link to={back} className="mt-4 inline-block text-accent hover:underline">Go back</Link>
    </div>
  );
}
