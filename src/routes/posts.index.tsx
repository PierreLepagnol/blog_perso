import { createFileRoute } from "@tanstack/react-router";
import { ArticleList } from "@/components/ArticleList";

export const Route = createFileRoute("/posts/")({ component: PostsPage });

function PostsPage() {
  return (
    <div className="mx-auto max-w-3xl lg:pt-2">
      <h1 className="border-b-2 border-ink pb-2 text-4xl">Articles</h1>
      <ArticleList />
    </div>
  );
}
