import type { ReactNode } from "react";

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 border-t border-line px-6 py-16">
      <div className="grid gap-8 md:grid-cols-[200px_1fr]">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
