import { Link, useParams } from "react-router-dom";
import { posts } from "../data/content";
import { Missing } from "./ProjectPage";

export default function BlogPost() {
  const post = posts.find((p) => p.slug === useParams().slug);
  if (!post) return <Missing what="post" back="/blog" />;
  return (
    <article className="mx-auto max-w-2xl px-6 py-14">
      <Link to="/blog" className="text-sm text-muted hover:text-ink">All posts</Link>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">{post.title}</h1>
      <p className="mt-1 text-sm text-muted">{post.date}</p>
      <div className="mt-8 space-y-4 leading-relaxed">
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
    </article>
  );
}
