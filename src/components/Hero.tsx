import { Link } from "react-router-dom";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-20 pt-16 sm:pt-24 md:grid-cols-[1fr_260px]">
      <div>
        <p className="text-muted">{profile.name} · {profile.role}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
          {profile.headline}
        </h1>
        <p className="mt-4 text-sm text-muted">{profile.location}</p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link to="/#projects" className="rounded bg-accent px-5 py-2.5 font-semibold text-white hover:opacity-90">See my projects</Link>
          <a href={profile.resumeUrl} target="_blank" className="rounded border border-ink px-5 py-2.5 font-semibold hover:bg-ink hover:text-paper">Download resume</a>
          <a href={profile.github} target="_blank" className="px-3 py-2.5 text-muted underline-offset-4 hover:text-ink hover:underline">GitHub</a>
          <a href={profile.linkedin} target="_blank" className="px-3 py-2.5 text-muted underline-offset-4 hover:text-ink hover:underline">LinkedIn</a>
        </div>
      </div>
      <img 
        src={profile.photo} 
        alt={`Portrait of ${profile.name}`} 
        className="order-first aspect-square w-40 rounded-full border border-line object-cover object-top md:order-none md:w-full md:rounded-2xl" 
      />

    </section>
  );
}
