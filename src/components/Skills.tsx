import { skills, achievements } from "../data/content";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-4 text-sm">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-1 sm:grid-cols-[160px_1fr]">
            <dt className="font-semibold">{s.group}</dt>
            <dd className="text-muted">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-10 font-bold">Achievements and certifications</h3>
      <ul className="mt-2 list-disc pl-5 text-sm">
        {achievements.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </Section>
  );
}
