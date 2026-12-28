# tenprinciples.design

A single-page static site presenting Dieter Rams' "Ten Principles for Good Design".
Public repo, public site, open to outside contributions.

## Stack

- **Astro 7**, `output: "static"`, deployed to **Cloudflare Workers** via
  `@astrojs/cloudflare`, configured in `cloudflare.config.ts` (from `cf/config`). The
  adapter adds the server entrypoint and `ASSETS` binding; build output goes to
  `.cloudflare/output/v1/` and binding types to `.cloudflare/types/` (both gitignored).
- **Tailwind 4** built as a **separate step** — `build:css` runs the Tailwind CLI into
  `src/styles/output.css` (gitignored), which `src/layouts/root.astro` inlines with `?raw`.
- **pnpm** (see `packageManager`), **Node 24** (`.node-version`, and `engine-strict=true` in
  `.npmrc` means other majors are refused).
- **Cloud sessions**: `.claude/hooks/session-start.sh`, a SessionStart hook registered in
  `.claude/settings.json`, runs `.agents/setup.sh` in Claude Code cloud sessions only. It
  installs the `.node-version` Node and runs `pnpm install`; put repo-specific extras in
  `.agents/setup.local.sh` rather than editing the script.

## Layout

- `src/principles/*.md` — the ten principles, one file each, `NN-` prefixed. The prefix is
  load-bearing: `src/pages/index.astro` parses it to sort and throws if it can't.
- `src/pages/` — `index.astro`, `404.astro`, `manifest.webmanifest.ts`, `sitemap.xml.ts` (a
  one-URL sitemap for crawlers), and `api/event.ts` (the only non-prerendered route, a
  proxy for Plausible).
- `src/config.ts` — site title, description, and attribution.

## Commands

```sh
pnpm install
pnpm dev
pnpm build    # build:css + cf workers types + astro check + astro build
pnpm preview
```

## Discoverability and bots

The site should stay easy for search engines and AI agents to read. Its Cloudflare
settings live in the dashboard, not in this repo, so they are recorded here:

- **Bot Fight Mode stays off.** On the zone's plan it can't be given exceptions, and it
  challenges legitimate fetches from cloud networks, such as link previews and AI
  assistants fetching a page for a user. Don't turn it back on to harden the site.
- **Bots are handled instead** by Cloudflare's AI crawler controls (training crawlers are
  blocked) and a WAF custom rule that blocks common vulnerability-scanner paths. The
  dashboard is the source of truth for both.

## Merging and repo hygiene

- **Only the maintainer merges.** The `main` ruleset restricts updates to the maintainer
  (see [`.github/rulesets/README.md`](./.github/rulesets/README.md)). Agents
  open pull requests and get them green; they never merge or enable
  auto-merge.
- **This repo is public, so everything written here is published.** Files,
  commits, branch names, pull request titles and descriptions, and comments
  must not mention the maintainer's private repositories, internal tooling,
  automation, or plans. Describe the change itself and nothing about where it
  came from.

## Code Review Rules

Two checks are required on every pull request: the `prettier` CI job
(`prettier --check`) and `Workers Builds: tenprinciples-design`, which runs
`pnpm run build` in Cloudflare. There are no tests. [REVIEW.md](./REVIEW.md)
holds the review rules: every reviewer (Codex Code Review, `@claude` or a
person) reads it in full and applies it to the diff.
