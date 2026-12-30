import { createFileRoute } from "@tanstack/react-router";
import { ArticleList } from "@/components/ArticleList";

export const Route = createFileRoute("/posts/")({ component: PostsPage });

function PostsPage() {
  return (
    <div className="mx-auto max-w-3xl pt-4">
      <h1 className="border-b-2 border-ink pb-4 text-4xl">Articles</h1>
      <ArticleList />
    </div>
  );
}
