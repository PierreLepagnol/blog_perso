import { Link } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { posts } from "blog-catalog";

export function ArticleList() {
  if (!posts.length) {
    return <p className="py-6 text-neutral-600">No articles yet.</p>;
  }

  return (
    <div className="divide-y divide-neutral-300">
      {posts.map((post) => (
        <article key={post.slug} className="relative py-4">
          <div className="mb-1.5 flex flex-wrap items-center gap-x-2 font-sans text-sm text-neutral-600">
            <time dateTime={post.date}>
              {format(parseISO(post.date), "LLLL d, yyyy")}
            </time>
            <span aria-hidden>·</span>
            <span>{post.readTime} min read</span>
          </div>
          <h2 className="mb-1.5 text-balance text-2xl leading-tight tracking-tight sm:text-3xl">
            <Link
              to="/posts/$slug"
              params={{ slug: post.slug }}
              className="transition-colors after:absolute after:inset-0 hover:text-editorial-red"
            >
              {post.draft ? `Draft · ${post.title}` : post.title}
            </Link>
          </h2>
          <p className="mb-2 text-pretty text-base leading-6 text-neutral-700 sm:text-lg">
            {post.excerpt}
          </p>
          <ul className="flex flex-wrap gap-1.5 font-sans text-xs font-medium text-neutral-700">
            {post.tags.slice(0, 3).map((tag) => (
              <li key={tag} className="rounded-sm bg-neutral-200/70 px-2 py-0.5">
                {tag}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
