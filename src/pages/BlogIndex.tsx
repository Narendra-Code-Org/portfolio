import { Link } from "react-router-dom";
import { posts } from "../data/content";

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-4xl font-extrabold tracking-tight">Blog</h1>
      <ul className="mt-8 divide-y divide-line">
        {posts.map((p) => (
          <li key={p.slug} className="py-6">
            <Link to={`/blog/${p.slug}`} className="text-xl font-bold hover:text-accent">{p.title}</Link>
            <p className="text-sm text-muted">{p.date}</p>
            <p className="mt-2 max-w-xl text-muted">{p.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
