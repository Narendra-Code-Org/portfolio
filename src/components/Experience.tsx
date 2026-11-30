import { experience } from "../data/content";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8 border-l border-line pl-6">
        {experience.map((j) => (
          <li key={j.role + j.company} className="relative">
            <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            <h3 className="font-bold">{j.role}</h3>
            <p className="text-sm text-muted">{j.company} · {j.period}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {j.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
