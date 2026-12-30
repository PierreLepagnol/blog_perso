import { resolve } from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { buildPosts, generatedDir, readEntries } from "./scripts/posts.ts";

export default defineConfig(({ command, isPreview }) => {
  const posts = command === "build" ? readEntries(false) : [];
  return {
    resolve: {
      alias: {
        "@": resolve("."),
        "blog-catalog": resolve(
          generatedDir(command === "serve"),
          "catalog.ts",
        ),
      },
    },
    plugins: [
      {
        name: "blog-content",
        async buildStart() {
          if (command === "build" && this.environment.name === "client") {
            await buildPosts(false);
          }
        },
        async configureServer(server: ViteDevServer) {
          if (isPreview) return;
          await buildPosts(true);
          let pending = Promise.resolve();
          server.watcher.on("all", (_, file) => {
            if (
              file.endsWith("/data/projects.yml") ||
              /\/posts\/[^/]+\.mdx$/.test(file)
            ) {
              pending = pending
                .then(async () => {
                  await buildPosts(true);
                  server.ws.send({ type: "full-reload" });
                })
                .catch((error) => {
                  server.config.logger.error(String(error));
                  server.ws.send({
                    type: "error",
                    err: { message: String(error), stack: error.stack },
                  });
                });
            }
          });
        },
      } satisfies Plugin,
      tanstackStart({
        pages: [
          "/",
          "/posts",
          ...posts.map((post) => "/posts/" + post.slug),
        ].map((path) => ({ path })),
        prerender: {
          enabled: true,
          crawlLinks: false,
          failOnError: true,
          autoStaticPathsDiscovery: false,
        },
      }),
      react(),
    ],
  };
});
