import { Link } from "react-router-dom";
import { posts } from "../data/content";
import Section from "./Section";

export default function BlogPreview() {
  return (
    <Section id="blog" title="Writing">
      <ul className="divide-y divide-line">
        {posts.slice(0, 3).map((p) => (
          <li key={p.slug} className="py-5 first:pt-0">
            <Link to={`/blog/${p.slug}`} className="font-bold hover:text-accent">{p.title}</Link>
            <p className="text-sm text-muted">{p.date}</p>
          </li>
        ))}
      </ul>
      <Link to="/blog" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">All posts</Link>
    </Section>
  );
}
