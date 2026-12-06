# humble-bundle-keys-www

The website for [humble-bundle-keys](https://github.com/gfargo/humble-bundle-keys), live at **[humble-bundle-keys.griffen.codes](https://humble-bundle-keys.griffen.codes/)**.

humble-bundle-keys is a free, open-source command-line tool. It copies every game key in your Humble Bundle library into one CSV, and warns you before an unrevealed key passes Humble's reveal deadline. This repo holds only the site. The tool, its issues and its docs are in [gfargo/humble-bundle-keys](https://github.com/gfargo/humble-bundle-keys).

## Development

You need Node 20 or later and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

`pnpm dev` and `pnpm build` both run two fetch scripts first:

| Script | Fetches | Writes |
| --- | --- | --- |
| `scripts/fetch-wiki.mjs` | The tool's [GitHub wiki](https://github.com/gfargo/humble-bundle-keys/wiki), shallow-cloned into `.wiki-clone/`. Its `Home.md` becomes the docs index. | `src/data/wiki.json` |
| `scripts/fetch-stats.mjs` | The latest version and monthly downloads from PyPI, and stars and forks from GitHub. | `src/data/stats.json` |

Both files are generated and gitignored. If a fetch fails, for example when you're offline, the script falls back to empty values and the build continues.

```bash
pnpm lint
pnpm build
pnpm start      # serve the production build
```

## Layout

```
src/
  app/          layout and metadata, the page, 404, OG and Twitter images, icons, robots, sitemap
  components/   one file per section: Hero, Stages, Reveal, LibrarySearch, Features, Install, Docs, Footer…
  data/         sample.ts (the demo library) plus the generated wiki.json and stats.json
  lib/          analytics.ts, typed wrappers around Vercel Analytics events
```

The demo library in `src/data/sample.ts` uses invented keys. Its deadlines are stored as days from today, so the demo's expiry warning always has something to show.

## Updating the site for a new release

1. Read the tool's `CHANGELOG.md`. Update any copy that describes changed behavior, mainly in the hero, Stages, Features and Install sections.
2. The docs links are rebuilt from the wiki on every deploy, so update the wiki first.
3. The version and download numbers are read from PyPI at build time. Redeploy after publishing a release to pick them up.

## Deployment

The site is hosted on Vercel. Pushes to `main` deploy to production, and pull requests get preview deployments.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) for animation
- Barlow for text and Barlow Condensed for headings, with JetBrains Mono for commands only (loaded with `next/font`)
- Vercel Analytics and Speed Insights
- pnpm
