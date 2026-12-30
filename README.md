# Personal blog

TanStack Start prerenders the site for GitHub Pages. Use Node.js 24 and Bun 1.3.9.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Edit the homepage in
`src/routes/index.tsx` and projects in `data/projects.yml`. No environment
variables are needed.

## Write an article

```sh
bun run post:new small-models "Working with small models"
```

1. Edit `posts/small-models.mdx`. Its filename sets the URL. Use lowercase letters, digits and single hyphens. The command refuses to overwrite an existing post.
2. Replace the excerpt, check the date (`YYYY-MM-DD`), and add tags such as `[NLP, ML]`. Preview at `/posts/small-models`. Development includes drafts and reloads when you save.
3. Put publishable assets in `public/posts/small-models/`. Reference them with `![Diagram](/posts/small-models/diagram.webp)`. All files under `public/` ship with the site, even when the article is a draft. Keep private working files outside that directory.
4. Run `bun run posts:check` to validate front matter, compile MDX including drafts, and check root-relative Markdown links and images. External URLs, fragments and custom JSX props are outside this check.
5. Set `draft: false` or remove the field and run `bun run build`. The date controls ordering only. Check the static output before pushing to main.

Use level-two and level-three headings for the automatic table of contents.
MDX supports GFM tables, highlighted fenced code, inline and display math,
and the components in `components/mdx_components.tsx`. Math macros live in
`lib/math-vocabulary.ts`. Reading time uses 200 words per minute.

- `bun run images:webp public/posts/small-models` converts PNG and JPEG files beside the originals.
- `bun run latex:render drafts/small-models` renders standalone figures into the draft's `rendered/` directory. It requires latexmk, pdftoppm and ImageMagick. Copy chosen figures into the public asset directory.

## Check and deploy

```sh
bun run lint
bun run build
python3 -m http.server 4173 --directory dist/client
```

The build compiles published articles, prerenders the homepage, archive and
article pages, then runs TypeScript checks. Each article body loads as a separate
module. Vite generates the article catalog and route tree automatically.

GitHub Actions deploys only `dist/client/` on pushes to `main` or manual runs.
Use GitHub Actions as the Pages source and serve the site at the domain root.

## Article rendering and scroll performance

The article route in `src/routes/posts.$slug.tsx` loads the selected MDX module.
Both layouts share one `IntersectionObserver` through `useActiveHeading` in
`components/TableOfContents.tsx`. When a heading enters the tracking area,
the observer moves `aria-current="location"` between links in both menus.
CSS handles the highlight. The observer disconnects when you leave the article.

To check for unnecessary renders after changing the article layout, run
`bun run dev` and open [Cross-LoRA Part 2](http://localhost:3000/posts/cross-lora2).
Wait for the page to settle, start a React DevTools Profiler recording, then
scroll through the first ten headings without clicking links. Stop recording
before navigating away. Check that the highlight moves without triggering
React commits. Repeat at a mobile viewport width.

In a local Chromium production build, scrolling through those headings went
from eight React commits to zero on desktop. The mobile check also recorded
zero commits after the change. These counts exclude initial rendering and
navigation.
