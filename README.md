# Vector — Official Website

Official website for [Vector](https://github.com/xanmoy/vector), an open-source native Linux terminal for developers, data engineers and infrastructure professionals.

**Proposed domain:** https://vector.xanmoy.dev  
**Website source:** https://github.com/xanmoy/vector-web  
**Application source:** https://github.com/xanmoy/vector

## Stack

Next.js App Router, React 19, strict TypeScript, Tailwind CSS 4, Geist fonts, MDX content, Shiki-highlighted code blocks, Lucide, next-themes and GitHub REST API. Server components are used by default; client components are scoped to navigation, theme switching, search and terminal demonstrations.

## Architecture

- `src/app` — pages, SEO, sitemap, error and loading states.
- `src/components` — shared layout, terminal demo, document rendering and interactive primitives.
- `src/content/docs` — source-controlled MDX documentation.
- `src/content/blog` — MDX engineering articles.
- `src/lib` — site configuration, content parsing and server-only GitHub integration.
- `public/branding` — official Vector branding asset.
- `tests` — content and claim validation.
- `.github/workflows` — lint, typecheck, tests and production build checks.

## Local development

Use Node.js 22+ and pnpm 10:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

## Environment variables

Copy `.env.example` to `.env.local` if needed.

| Variable | Description |
| --- | --- |
| `GITHUB_TOKEN` | Optional **server-side only** token for increasing the GitHub API rate allowance. Never prefix with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, defaults to `https://vector.xanmoy.dev`. |

GitHub requests are cached for one hour, time out after six seconds and degrade gracefully if GitHub is unavailable. Release assets are only shown when returned by the API.

## Documentation and blog authoring

Documentation lives in `src/content/docs/{slug}.mdx`; update `src/lib/site.ts` when adding a document route. Blog posts live in `src/content/blog` with frontmatter `title`, `description`, `date`, `author`, and `tags`. Keep shipping claims consistent with the actual [Vector application repository](https://github.com/xanmoy/vector).

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm format:check
```

CI uses the committed pnpm lockfile, then runs lint, typecheck, tests and the production build on pushes and pull requests. A headless Chromium screenshot audit records the homepage at desktop, tablet and mobile widths and the getting-started documentation page when Chrome is available on the runner. Aim for WCAG 2.2 AA and strong Lighthouse scores; **scores are not asserted without measurement**.

## Deployment

1. Import `xanmoy/vector-web` into Vercel as a Next.js project.
2. Set `NEXT_PUBLIC_SITE_URL=https://vector.xanmoy.dev` and optionally `GITHUB_TOKEN` as a server-only environment variable.
3. Use Vercel previews for pull requests; verify build, content and responsive layout before production release.
4. Configure `vector.xanmoy.dev` as a custom domain in Vercel and follow Vercel's displayed DNS record instructions in your DNS provider. Confirm SSL, redirects, sitemap and metadata after DNS propagation.

Do not assume the domain is active simply because it is configured in code.

## Contributions

Issues and pull requests are welcome. Include a reproducible scenario for defects. The product is licensed under GNU GPL-3.0-or-later; see the [application LICENSE](https://github.com/xanmoy/vector/blob/main/LICENSE).
