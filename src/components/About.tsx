import { profile } from "../data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-xl space-y-4 leading-relaxed">
        {profile.about.map((p) => <p key={p}>{p}</p>)}
      </div>
      <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
        {profile.facts.map((f) => (
          <div key={f.label} className="flex gap-6 py-3">
            <dt className="w-24 shrink-0 text-muted">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
