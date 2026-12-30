import { format, parseISO } from "date-fns";
import {
  createFileRoute,
  Link,
  notFound,
  lazyRouteComponent,
} from "@tanstack/react-router";
import { posts, articles } from "blog-catalog";
import { components } from "@/components/mdx_components";
import {
  TableOfContents,
  useActiveHeading,
} from "@/components/TableOfContents";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const bodies = new Map(
  posts.map(({ slug }) => [slug, lazyRouteComponent(articles[`./${slug}.js`])]),
);

export const Route = createFileRoute("/posts/$slug")({
  loader: async ({ params }) => {
    const post = posts.find((item) => item.slug === params.slug);
    if (!post) throw notFound();
    await bodies.get(post.slug)?.preload?.();
    return post;
  },
  head: ({ loaderData: post }) =>
    post
      ? {
          meta: [
            { title: post.title },
            { name: "description", content: post.excerpt },
            { property: "og:type", content: "article" },
            { property: "og:title", content: post.title },
            { property: "og:description", content: post.excerpt },
            { property: "article:published_time", content: post.date },
          ],
        }
      : {},
  component: Page,
});

function Page() {
  const post = Route.useLoaderData();
  const Body = bodies.get(post.slug)!;
  const toc = post.toc;
  const container = useActiveHeading(toc);

  return (
    <div
      ref={container}
      className="mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14"
    >
      <article className="min-w-0 lg:max-w-[860px] lg:justify-self-end">
        <Button
          asChild
          variant="ghost"
          className="mb-8 font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <Link to="/posts" className="no-underline hover:no-underline">
            <ArrowLeftIcon data-icon="inline-start" />
            Back to all articles
          </Link>
        </Button>

        <header className="mb-12 pb-8">
          {post.draft && <strong>Draft preview</strong>}
          <h1 className="mb-5 text-balance font-serif text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          <p className="mb-5 max-w-2xl text-pretty break-words text-lg leading-8 text-neutral-600">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-2 font-sans text-xs uppercase tracking-[0.14em] text-neutral-500">
            <time dateTime={post.date}>
              {format(parseISO(post.date), "LLLL d, yyyy")}
            </time>
            <span>&middot;</span>
            <span>{post.readTime} min read</span>
          </div>
        </header>
        <Separator className="-mt-12 mb-12" />

        {toc.length > 0 ? (
          <details
            className="mb-10 rounded-sm border-l-2 border-editorial-red pl-4 lg:hidden"
            open
          >
            <summary className="cursor-pointer font-sans text-[0.62rem] font-bold uppercase tracking-[0.24em] text-editorial-red">
              Au sommaire
            </summary>
            <div className="mt-4">
              <TableOfContents items={toc} />
            </div>
          </details>
        ) : null}

        <div className="mdx">
          <Body components={components} />
        </div>

        <div className="mt-16 pt-7">
          <Separator className="-mt-7 mb-7" />
          <Button
            asChild
            variant="link"
            className="px-0 font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            <Link to="/posts">
              Back to all articles
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </article>

      {toc.length > 0 ? (
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-8 pt-1">
            <TableOfContents items={toc} />
          </div>
        </aside>
      ) : null}
    </div>
  );
}
