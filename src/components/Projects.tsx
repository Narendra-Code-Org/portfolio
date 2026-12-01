import { Link } from "react-router-dom";
import { projects } from "../data/content";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="divide-y divide-line">
        {projects.map((p) => (
          <li key={p.slug} className="py-8 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold">
                <Link to={`/projects/${p.slug}`} className="hover:text-accent">{p.title}</Link>
              </h3>
              {p.status && <span className="text-sm text-muted">{p.status}</span>}
            </div>
            <p className="mt-2 max-w-xl text-muted">{p.summary}</p>
            <p className="mt-3 text-sm text-muted">{p.stack.join(", ")}</p>
            <div className="mt-3 flex gap-5 text-sm font-semibold text-accent">
              <Link to={`/projects/${p.slug}`} className="hover:underline">Read the case study</Link>
              {p.demo && <a href={p.demo} target="_blank" className="hover:underline">Live demo</a>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
