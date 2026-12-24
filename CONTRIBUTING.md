# Contributing

## 🚀 Project Structure

Inside of the [Astro](https://astro.build) project, you'll see the following folders and files:

```
/
├── public/
├── src/
│   ├── config.ts
│   ├── content.config.ts
│   ├── layouts/
│   │   └── root.astro
│   ├── pages/
│   │   ├── 404.astro
│   │   ├── api/
│   │   │   └── event.ts
│   │   ├── index.astro
│   │   ├── manifest.webmanifest.ts
│   │   └── sitemap.xml.ts
│   ├── principles/
│   │   └── NN-*.md
│   ├── styles/
│   │   └── input.css
│   └── utils.ts
├── astro.config.ts
├── cloudflare.config.ts
└── package.json
```

Astro looks for `.md` files in the `src/principles/` directory. Each principle is exposed as a list in `index.astro`.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command             | Action                                                   |
| :------------------ | :------------------------------------------------------- |
| `pnpm install`      | Installs dependencies                                    |
| `pnpm dev`          | Starts local dev server at `localhost:4321`              |
| `pnpm build`        | Build your production site to `./.cloudflare/output/v1/` |
| `pnpm preview`      | Preview your build locally, before deploying             |
| `pnpm astro ...`    | Run CLI commands like `astro add`, `astro check`         |
| `pnpm astro --help` | Get help using the Astro CLI                             |
