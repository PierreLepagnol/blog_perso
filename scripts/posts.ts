import {
  statSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { compile } from "@mdx-js/mdx";
import { parse } from "yaml";
import { z } from "zod";
import type { Root } from "hast";
import { toString } from "hast-util-to-string";
import { visit } from "unist-util-visit";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { katexMacros } from "../lib/math-vocabulary.ts";

const required = z.string().trim().min(1);
const schema = z.object({
  title: required,
  excerpt: required,
  date: z.string().date(),
  tags: z.array(required),
  draft: z.boolean().default(false),
  cover: required.optional(),
});
export type Post = z.infer<typeof schema> & {
  slug: string;
  readTime: number;
  toc: { id: string; text: string; level: 2 | 3 }[];
};

export function generatedDir(includeDrafts: boolean) {
  return includeDrafts ? "src/generated/dev" : "src/generated/production";
}

export function readEntries(includeDrafts: boolean) {
  return readdirSync("posts")
    .filter((name) => name.endsWith(".mdx"))
    .flatMap((name) => {
      const slug = name.slice(0, -4);
      const source = readFileSync(`posts/${name}`, "utf8").replaceAll(
        "\r\n",
        "\n",
      );
      const header = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(source);
      if (!header) throw new Error(`${name}: missing YAML front matter`);
      const data = parse(header[1]);
      if (data?.draft === true && !includeDrafts) return [];
      const result = schema.safeParse(data);
      if (!result.success) throw new Error(`${name}: ${result.error.message}`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
        throw new Error(`Invalid slug: ${slug}`);
      return [
        { ...result.data, slug, body: source.slice(header[0].length).trim() },
      ];
    });
}

export async function buildPosts(includeDrafts: boolean, checkOnly = false) {
  const { projects } = z
    .object({
      projects: z.array(
        z.object({
          title: required,
          description: required,
          url: required.optional(),
        }),
      ),
    })
    .parse(parse(readFileSync("data/projects.yml", "utf8")));

  const output = generatedDir(includeDrafts);
  const entries = readEntries(includeDrafts);
  const pages = new Set([
    "/",
    "/posts",
    ...entries.map((p) => "/posts/" + p.slug),
  ]);
  const posts: Post[] = [];
  if (!checkOnly) mkdirSync(output, { recursive: true });
  for (const { body, ...metadata } of entries) {
    const toc: Post["toc"] = [];
    function checkLink(value: unknown) {
      if (typeof value !== "string" || !/^\/(?!\/)/.test(value)) return;
      const path = decodeURIComponent(value.split(/[?#]/)[0]);
      if (
        !pages.has(path.replace(/\/$/, "") || "/") &&
        !statSync("public" + path, { throwIfNoEntry: false })?.isFile()
      ) {
        throw new Error(`${metadata.slug}: missing page or asset ${value}`);
      }
    }
    checkLink(metadata.cover);
    const inspect = () => (tree: Root) => {
      visit(tree, "element", (node) => {
        checkLink(node.properties.src);
        checkLink(node.properties.href);
        if (node.tagName === "h2" || node.tagName === "h3") {
          toc.push({
            id: String(node.properties.id),
            text: toString(node),
            level: node.tagName === "h2" ? 2 : 3,
          });
        }
      });
    };
    const compiled = await compile(
      { value: body, path: `posts/${metadata.slug}.mdx` },
      {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          inspect,
          rehypeAutolinkHeadings,
          [rehypeKatex, { macros: katexMacros }],
          [rehypePrettyCode, { theme: { dark: "github-dark" } }],
        ],
      },
    );
    const readTime = Math.max(1, Math.ceil(body.split(/\s+/).length / 200));
    posts.push({ ...metadata, toc, readTime });
    if (!checkOnly)
      writeFileSync(`${output}/${metadata.slug}.js`, String(compiled));
  }
  posts.sort((a, b) => b.date.localeCompare(a.date));
  if (!checkOnly) {
    for (const file of readdirSync(output)) {
      if (file.endsWith(".js") && !posts.some((p) => file === p.slug + ".js"))
        unlinkSync(output + "/" + file);
    }
    writeFileSync(
      output + "/catalog.ts",
      `
import type { Post } from "../../../scripts/posts";
import type { components } from "../../../components/mdx_components";
export const articles = import.meta.glob<{
  default: React.FC<{ components: typeof components }>;
}>("./*.js");
export const posts: Post[] = ${JSON.stringify(posts)};
export const projects: {title:string;description:string;url?:string}[] = ${JSON.stringify(projects)};
`,
    );
  }
  return posts;
}
