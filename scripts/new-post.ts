import { mkdirSync, writeFileSync } from "node:fs";
import { stringify } from "yaml";

const [slug, ...words] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  throw new Error('Usage: bun run post:new my-article "My article"');
}
const header = stringify({
  title: words.join(" ") || slug.replaceAll("-", " "),
  date: new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(
    new Date(),
  ),
  excerpt: "Write a short summary here.",
  tags: [],
  draft: true,
});
const file = `posts/${slug}.mdx`;
writeFileSync(file, `---\n${header}---\n\n## Introduction\n\n`, { flag: "wx" });
mkdirSync(`public/posts/${slug}`, { recursive: true });
console.log(`Created ${file}. Preview at /posts/${slug} with bun run dev.`);
