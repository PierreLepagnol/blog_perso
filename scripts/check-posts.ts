import { buildPosts } from "./posts.ts";

const posts = await buildPosts(true, true);
console.log(`Checked ${posts.length} articles including drafts.`);
